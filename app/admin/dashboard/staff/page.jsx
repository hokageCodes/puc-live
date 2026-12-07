'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import AddUserModal from '../../../../components/admin/users/AddUserModal';
import { Search, UserPlus, Edit2, Trash2, Eye, EyeOff, Send, ChevronLeft, ChevronRight, MoreHorizontal, CheckCircle2, Clock, CircleDashed, GripVertical, ArrowUpDown, RefreshCw, MapPin, Check, Minus } from 'lucide-react';
import { toast } from 'react-toastify';
import { getImageUrl } from '../../../../lib/getImageUrl';
import { useAdminAuth } from '../../../../components/admin/AdminAuthContext';
import { useRefetchOnVisible } from '../../../../hooks/useRefetchOnVisible';
import u from '../../../../components/admin/ui.module.css';
import t from '../../../../components/admin/staff.module.css';

const ROLE_LABELS = {
  staff: 'Staff', teamLead: 'Team Lead', lineManager: 'Line Manager',
  hr: 'HR', admin: 'Admin', cms: 'CMS',
};

const OFFICE_LOCATION_LABELS = {
  lagos: 'PUC Lagos',
  abuja: 'PUC Abuja',
  uyo: 'PUC Uyo',
};

const POSITION_GROUPS = {
  'Executive Leadership': ['senior partner', 'managing partner', 'partner'],
  'Team Leadership': ['managing associate', 'senior associate'],
  'Associates': ['associate'],
};

const fmt = (v) => {
  if (!v) return null;
  const d = new Date(v);
  return isNaN(d) ? null : new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).format(d);
};

const getStatus = (p) => {
  if (p?.passwordSetAt) return { key: 'active', label: 'Active', since: fmt(p.passwordSetAt) };
  if (p?.lastInviteSentAt) return { key: 'invited', label: 'Invited', since: fmt(p.lastInviteSentAt) };
  return { key: 'pending', label: 'Pending', since: null };
};

const STATUS_NOTE = {
  active: (since) => (since ? `Activated ${since}` : 'Activated'),
  invited: (since) => (since ? `Invite sent ${since}` : 'Invite sent'),
  pending: () => 'No invite sent yet',
};

const StatusDot = ({ status }) => {
  const map = { active: CheckCircle2, invited: Clock, pending: CircleDashed };
  const Icon = map[status.key] || CircleDashed;
  return (
    <span className={t.status} data-key={status.key}>
      <Icon aria-hidden="true" />
      {status.label}
    </span>
  );
};

function ActionsMenu({ person, onEdit, onDelete, onToggleVisibility, onSendInvite, inviteLoading }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const status = getStatus(person);
  const visible = person.isVisible !== false;

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', handler);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('mousedown', handler); document.removeEventListener('keydown', key); };
  }, []);

  return (
    <div ref={ref} className={t.menuWrap}>
      <button type="button" onClick={() => setOpen((o) => !o)} className={t.dots} aria-label={`Actions for ${person.firstName} ${person.lastName}`} aria-haspopup="menu" aria-expanded={open}>
        <MoreHorizontal aria-hidden="true" />
      </button>
      {open && (
        <div className={t.menu} role="menu">
          <button type="button" onClick={() => { onEdit(); setOpen(false); }}>
            <Edit2 aria-hidden="true" /> Edit profile
          </button>
          {status.key === 'pending' && (
            <button type="button" onClick={() => { onSendInvite(); setOpen(false); }} disabled={inviteLoading}>
              <Send aria-hidden="true" />
              {inviteLoading ? 'Sending…' : 'Send invite'}
            </button>
          )}
          {(status.key === 'invited' || status.key === 'active') && (
            <button
              type="button"
              onClick={() => {
                if (status.key === 'active') return;
                onSendInvite();
                setOpen(false);
              }}
              disabled={inviteLoading || status.key === 'active'}
              title={status.key === 'active' ? 'This person has already activated their account.' : undefined}
            >
              <Send aria-hidden="true" />
              {inviteLoading ? 'Sending…' : 'Resend invite'}
            </button>
          )}
          <button type="button" onClick={() => { onToggleVisibility(); setOpen(false); }}>
            {visible
              ? <><EyeOff aria-hidden="true" /> Hide from site</>
              : <><Eye aria-hidden="true" /> Show on site</>}
          </button>
          <hr />
          <button type="button" className={t.danger} onClick={() => { onDelete(); setOpen(false); }}>
            <Trash2 aria-hidden="true" /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

function Avatar({ person }) {
  const initials = `${person.firstName?.[0] ?? ''}${person.lastName?.[0] ?? ''}`.toUpperCase();
  const src = getImageUrl(person.profilePhoto);
  return src && !src.includes('default-avatar') ? (
    <img src={src} alt={initials} className={t.avatar} />
  ) : (
    <span className={t.avatar} aria-hidden="true">{initials || '?'}</span>
  );
}

function ArrangeView({ staff, base, getAuthHeaders, onDone }) {
  const buildGroups = (list) => {
    const groups = {};
    Object.keys(POSITION_GROUPS).forEach((g) => { groups[g] = []; });
    groups['Other'] = [];
    list.forEach((p) => {
      const pos = p.position?.trim().toLowerCase() || '';
      let placed = false;
      for (const [group, positions] of Object.entries(POSITION_GROUPS)) {
        if (positions.includes(pos)) { groups[group].push(p); placed = true; break; }
      }
      if (!placed) groups['Other'].push(p);
    });
    Object.keys(groups).forEach((g) => {
      groups[g].sort((a, b) => (a.displayOrder ?? 0) - (b.displayOrder ?? 0));
    });
    return groups;
  };

  const [groups, setGroups] = useState(() => buildGroups(staff));
  const [saving, setSaving] = useState(false);
  const dragSrc = useRef(null); // { group, index }

  useEffect(() => {
    setGroups(buildGroups(staff));
  }, [staff]);

  const handleDragStart = (group, index) => {
    dragSrc.current = { group, index };
  };

  const handleDragOver = (e, group, index) => {
    e.preventDefault();
    if (!dragSrc.current || dragSrc.current.group !== group) return;
    const src = dragSrc.current.index;
    if (src === index) return;
    setGroups((prev) => {
      const next = { ...prev, [group]: [...prev[group]] };
      const [moved] = next[group].splice(src, 1);
      next[group].splice(index, 0, moved);
      dragSrc.current = { group, index };
      return next;
    });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const updates = [];
      Object.values(groups).forEach((members) => {
        members.forEach((m, i) => updates.push({ id: m._id, displayOrder: i }));
      });
      const r = await fetch(`${base}/api/staff/reorder`, {
        method: 'PATCH',
        cache: 'no-store',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', ...getAuthHeaders() },
        body: JSON.stringify({ updates }),
      });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Save failed');
      toast.success('Order saved — website will reflect this order.');
      onDone();
    } catch (e) {
      toast.error(e.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={t.stack} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div className={`${u.card} ${u.pad} ${t.hint}`}>
        <p className={u.sub}>Drag staff within each category. The order here is how they appear on the website.</p>
        <div className={t.actions}>
          <button type="button" onClick={onDone} className={u.ghost}>Cancel</button>
          <button type="button" onClick={handleSave} disabled={saving} className={u.btn}>{saving ? 'Saving…' : 'Save order'}</button>
        </div>
      </div>

      {Object.entries(groups).map(([groupName, members]) => {
        if (members.length === 0) return null;
        return (
          <section key={groupName} className={`${u.card} ${u.pad} ${t.group}`}>
            <div className={t.groupHead}>
              <h2>{groupName}</h2>
              <p className={`${t.sm} ${u.muted}`}>{members.length} member{members.length !== 1 ? 's' : ''}</p>
            </div>
            <ul className={t.drag}>
              {members.map((person, index) => (
                <li
                  key={person._id}
                  draggable
                  onDragStart={() => handleDragStart(groupName, index)}
                  onDragOver={(e) => handleDragOver(e, groupName, index)}
                >
                  <GripVertical className={t.grip} aria-hidden="true" />
                  <span className={t.num}>{index + 1}</span>
                  <Avatar person={person} />
                  <div className={t.grow}>
                    <p className={t.name}>{person.firstName} {person.lastName}</p>
                    {person.position && <p className={t.role}>{person.position}</p>}
                  </div>
                  <span className={t.chip} data-tone={person.isVisible !== false ? 'good' : undefined}>
                    {person.isVisible !== false ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />}
                    {person.isVisible !== false ? 'Live' : 'Hidden'}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export default function StaffManagementPage() {
  const { getAuthHeaders } = useAdminAuth();
  const [staff, setStaff] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [teams, setTeams] = useState([]);
  const [practiceAreas, setPracticeAreas] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [inviteLoadingId, setInviteLoadingId] = useState(null);
  const [arrangeMode, setArrangeMode] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const pageSize = 25;
  const base = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';

  const applyUpdate = (id, changes) => {
    const patch = (list) => list.map((x) => (x._id === id ? { ...x, ...changes } : x));
    setStaff(patch);
    setFiltered(patch);
  };

  const fetchData = useCallback(async ({ soft = false } = {}) => {
    if (!soft) setLoading(true);
    try {
      const h = getAuthHeaders();
      const [r1, r2, r3, r4] = await Promise.all([
        fetch(`${base}/api/staff`, { cache: 'no-store', credentials: 'include', headers: h }),
        fetch(`${base}/api/departments`, { cache: 'no-store', credentials: 'include', headers: h }),
        fetch(`${base}/api/teams`, { cache: 'no-store', credentials: 'include', headers: h }),
        fetch(`${base}/api/practice-areas`, { cache: 'no-store', credentials: 'include', headers: h }),
      ]);
      if (![r1, r2, r3, r4].every((r) => r.ok)) throw new Error('Failed to load staff data.');
      const [s, d, t, p] = await Promise.all([r1, r2, r3, r4].map((r) => r.json()));
      setStaff(s); setFiltered(s); setCurrentPage(1);
      setDepartments(d); setTeams(t); setPracticeAreas(p);
    } catch (e) {
      toast.error(e.message || 'Failed to load staff data.');
    } finally {
      if (!soft) setLoading(false);
    }
  }, [base, getAuthHeaders]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useRefetchOnVisible(() => fetchData({ soft: true }));

  // Keep the arrows rolling for at least a moment, so a fast reload still shows that it worked.
  const refresh = async () => {
    if (refreshing) return;
    setRefreshing(true);
    await Promise.all([fetchData({ soft: true }), new Promise((r) => setTimeout(r, 900))]);
    setRefreshing(false);
  };

  useEffect(() => {
    let list = [...staff];
    if (searchTerm.trim()) {
      const t = searchTerm.toLowerCase();
      list = list.filter((p) =>
        `${p.firstName} ${p.lastName}`.toLowerCase().includes(t) ||
        p.email?.toLowerCase().includes(t) ||
        p.position?.toLowerCase().includes(t)
      );
    }
    if (departmentFilter) list = list.filter((p) => p.department?._id === departmentFilter);
    setFiltered(list);
    setCurrentPage(1);
  }, [searchTerm, departmentFilter, staff]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(Math.max(currentPage, 1), totalPages);
  const slice = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);
  const totalVisible = staff.filter((p) => p.isVisible !== false).length;
  const totalActive = staff.filter((p) => p.passwordSetAt).length;

  const handleDelete = async (id) => {
    if (!confirm('Permanently delete this staff member?')) return;
    try {
      const r = await fetch(`${base}/api/staff/${id}`, { method: 'DELETE', cache: 'no-store', credentials: 'include', headers: { 'Content-Type': 'application/json', ...getAuthHeaders() } });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || 'Delete failed');
      setStaff((p) => p.filter((s) => s._id !== id));
      setFiltered((p) => p.filter((s) => s._id !== id));
      toast.success('Staff member deleted.');
    } catch (e) { toast.error(e.message); }
  };

  const handleToggleVisibility = async (person) => {
    const isVisible = person.isVisible !== false;
    const next = !isVisible;
    const fd = new FormData();
    fd.append('isVisible', String(next));
    try {
      const r = await fetch(`${base}/api/staff/${person._id}`, { method: 'PUT', cache: 'no-store', credentials: 'include', headers: getAuthHeaders(), body: fd });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || 'Update failed');
      applyUpdate(person._id, { isVisible: next });
      toast.success(`${next ? 'Now visible' : 'Hidden'} on website.`);
    } catch (e) { toast.error(e.message); }
  };

  const handleSendInvite = async (person) => {
    setInviteLoadingId(person._id);
    try {
      const r = await fetch(`${base}/api/auth/invite`, { method: 'POST', cache: 'no-store', credentials: 'include', headers: { 'Content-Type': 'application/json', ...getAuthHeaders() }, body: JSON.stringify({ email: person.email }) });
      if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || 'Failed to send invite');
      toast.success('Activation email sent.');
      applyUpdate(person._id, { lastInviteSentAt: new Date().toISOString() });
    } catch (e) { toast.error(e.message); }
    finally { setInviteLoadingId(null); }
  };

  if (loading) {
    return (
      <div className={`${u.root} ${u.page}`}>
        <div className={`${u.card} ${t.loading} ${u.muted}`} role="status">
          <span className={t.spin} aria-hidden="true" />
          <p>Loading staff directory…</p>
        </div>
      </div>
    );
  }

  if (arrangeMode) {
    return (
      <div className={`${u.root} ${u.page}`}>
        <div className={t.headText}>
          <h1 className={u.title}>Arrange Staff Order</h1>
          <p className={u.sub}>Drag to set the display order per category on the website.</p>
        </div>
        <ArrangeView
          staff={staff}
          base={base}
          getAuthHeaders={getAuthHeaders}
          onDone={() => { setArrangeMode(false); fetchData(); }}
        />
      </div>
    );
  }

  const pageNumbers = [];
  for (let n = 1; n <= totalPages; n++) {
    if (n === 1 || n === totalPages || Math.abs(n - safePage) <= 1) pageNumbers.push(n);
  }

  return (
    <div className={`${u.root} ${u.page}`}>

      <div className={t.head}>
        <div className={t.headText}>
          <h1 className={u.title}>Staff Directory</h1>
          <p className={u.sub}>
            {staff.length} members · {totalVisible} visible on site · {totalActive} activated
          </p>
        </div>
        <div className={t.actions}>
          <button type="button" title="Reload directory from server" onClick={refresh} className={u.ghost} aria-busy={refreshing}>
            <RefreshCw className={refreshing ? u.roll : undefined} aria-hidden="true" />
            Refresh
          </button>
          <button type="button" onClick={() => setArrangeMode(true)} className={u.ghost}>
            <ArrowUpDown aria-hidden="true" />
            Arrange order
          </button>
          <button type="button" onClick={() => { setEditingStaff(null); setShowModal(true); }} className={u.btn}>
            <UserPlus aria-hidden="true" />
            Add staff
          </button>
        </div>
      </div>

      <div className={t.stats}>
        {[
          { label: 'Total staff', value: staff.length, sub: 'in directory' },
          { label: 'Live on site', value: totalVisible, sub: 'publicly visible' },
          { label: 'Activated', value: totalActive, sub: 'portal access' },
          { label: 'Pending', value: staff.length - totalActive, sub: 'not yet activated' },
        ].map(({ label, value, sub }) => (
          <div key={label} className={`${u.card} ${u.pad} ${t.stat}`}>
            <p className={`${t.statLabel} ${u.muted}`}>{label}</p>
            <p className={t.statValue}>{value}</p>
            <p className={`${t.statSub} ${u.muted}`}>{sub}</p>
          </div>
        ))}
      </div>

      <div className={t.toolbar}>
        <div className={t.search}>
          <Search aria-hidden="true" />
          <input
            type="search"
            aria-label="Search staff"
            placeholder="Search name, email or position…"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={t.input}
          />
        </div>
        <select aria-label="Department" value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)} className={t.select}>
          <option value="">All departments</option>
          {departments.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
        </select>
        {(searchTerm || departmentFilter) && (
          <span className={`${t.count} ${u.muted}`} role="status">{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
        )}
      </div>

      <div className={`${u.card} ${t.tableWrap}`}>
        <table className={t.table}>
          <thead>
            <tr>
              <th scope="col">Person</th>
              <th scope="col">Department</th>
              <th scope="col">Office</th>
              <th scope="col">Practice areas</th>
              <th scope="col">Account</th>
              <th scope="col">Site</th>
              <th scope="col" className={t.right}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {slice.length === 0 && (
              <tr>
                <td colSpan={7} className={t.emptyRow}>No staff match your filter.</td>
              </tr>
            )}
            {slice.map((person, rowIndex) => {
              const status = getStatus(person);
              const visible = person.isVisible !== false;
              const roles = (person.roles || []).filter((r) => r !== 'staff');
              const pas = person.practiceAreas || [];
              const edge = rowIndex === 0 ? t.first : undefined;

              return (
                <tr key={person._id}>
                  <td className={edge}>
                    <div className={t.person}>
                      <Avatar person={person} />
                      <div className={t.personText}>
                        <p className={t.name}>{person.firstName} {person.lastName}</p>
                        <p className={`${t.email} ${u.muted}`}>{person.email}</p>
                        {person.position && <p className={t.role}>{person.position}</p>}
                      </div>
                    </div>
                  </td>
                  <td data-label="Department" className={edge}>
                    <div className={t.cell}>
                      <p className={t.primary}>{person.department?.name || <span className={t.dash}>—</span>}</p>
                      {person.team?.name && <p className={t.secondary}>{person.team.name}</p>}
                      {roles.length > 0 && (
                        <p className={t.roles}>{roles.map((r) => ROLE_LABELS[r] || r).join(' · ')}</p>
                      )}
                    </div>
                  </td>
                  <td data-label="Office" className={edge}>
                    {person.officeLocation ? (
                      <span className={t.office}>
                        <MapPin aria-hidden="true" />
                        {OFFICE_LOCATION_LABELS[person.officeLocation] || person.officeLocation}
                      </span>
                    ) : (
                      <span className={t.dash}>—</span>
                    )}
                  </td>
                  <td data-label="Practice areas" className={edge}>
                    {pas.length > 0 ? (
                      <div className={t.cell}>
                        <p className={t.primary} title={pas.map((a) => (typeof a === 'object' ? a.name : a)).join(', ')}>
                          {pas.slice(0, 2).map((a) => (typeof a === 'object' ? a.name : a)).join(', ')}
                        </p>
                        {pas.length > 2 && <p className={t.secondary}>+{pas.length - 2} more</p>}
                      </div>
                    ) : (
                      <span className={t.dash}>—</span>
                    )}
                  </td>
                  <td data-label="Account" className={edge}>
                    <div className={t.cell}>
                      <StatusDot status={status} />
                      <p className={t.secondary}>{STATUS_NOTE[status.key](status.since)}</p>
                      <p className={t.leave} data-on={person.leaveEnabled !== false}>
                        {person.leaveEnabled !== false ? <Check aria-hidden="true" /> : <Minus aria-hidden="true" />}
                        Leave {person.leaveEnabled !== false ? 'enabled' : 'disabled'}
                      </p>
                    </div>
                  </td>
                  <td data-label="Site" className={edge}>
                    <span className={t.site} data-on={visible}>
                      {visible ? <Eye aria-hidden="true" /> : <EyeOff aria-hidden="true" />}
                      {visible ? 'Live' : 'Hidden'}
                    </span>
                  </td>
                  <td className={`${t.right} ${edge || ''}`}>
                    <ActionsMenu
                      person={person}
                      onEdit={() => { setEditingStaff(person); setShowModal(true); }}
                      onDelete={() => handleDelete(person._id)}
                      onToggleVisibility={() => handleToggleVisibility(person)}
                      onSendInvite={() => handleSendInvite(person)}
                      inviteLoading={inviteLoadingId === person._id}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {totalPages > 1 && (
          <nav className={t.pager} aria-label="Pages">
            <p className={`${t.sm} ${u.muted}`}>
              {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filtered.length)} of {filtered.length}
            </p>
            <div className={t.pages}>
              <button type="button" className={t.pg} onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))} disabled={safePage === 1} aria-label="Previous page">
                <ChevronLeft aria-hidden="true" />
              </button>
              {pageNumbers.map((n, i) => (
                <span key={n} style={{ display: 'contents' }}>
                  {i > 0 && n - pageNumbers[i - 1] > 1 && <span className={t.gap}>…</span>}
                  <button type="button" className={t.pg} onClick={() => setCurrentPage(n)} aria-current={n === safePage ? 'page' : undefined} aria-label={`Page ${n}`}>{n}</button>
                </span>
              ))}
              <button type="button" className={t.pg} onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))} disabled={safePage === totalPages} aria-label="Next page">
                <ChevronRight aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
      </div>

      {showModal && (
        <AddUserModal
          onClose={() => { setShowModal(false); setEditingStaff(null); }}
          onSaved={() => { setShowModal(false); setEditingStaff(null); fetchData(); }}
          departments={departments}
          teams={teams}
          practiceAreas={practiceAreas}
          allStaff={staff}
          editingStaff={editingStaff}
        />
      )}
    </div>
  );
}
