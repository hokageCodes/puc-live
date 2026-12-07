'use client';
import { useState, useEffect, useLayoutEffect, useMemo } from 'react';
import { toast } from 'react-toastify';
import { Check } from 'lucide-react';
import { useAdminAuth } from '../AdminAuthContext';
import u from '../ui.module.css';
import m from './modal.module.css';

const DIVISIONS = [
  { value: 'legal', label: 'Legal (Website-facing)' },
  { value: 'admin', label: 'Admin/Operations' },
  { value: 'other', label: 'Other' },
];

const OFFICE_OPTIONS = [
  { value: '', label: 'Not set' },
  { value: 'lagos', label: 'PUC Lagos' },
  { value: 'abuja', label: 'PUC Abuja' },
  { value: 'uyo', label: 'PUC Uyo' },
];

const ROLE_OPTIONS = [
  { value: 'teamLead', label: 'Team Lead', description: 'Approves team members' },
  { value: 'lineManager', label: 'Line Manager', description: 'Approves departments' },
  { value: 'hr', label: 'HR', description: 'Final approval & settings' },
  { value: 'admin', label: 'Admin (Website/CMS)', description: 'Manages public site' },
];

const ROLE_LABELS = {
  staff: 'Staff',
  teamLead: 'Team Lead',
  lineManager: 'Line Manager',
  hr: 'HR',
  admin: 'Admin',
};

function Switch({ on, onToggle, labelId }) {
  return (
    <button type="button" role="switch" aria-checked={on} aria-labelledby={labelId} className={m.switch} onClick={onToggle}><i /></button>
  );
}

export default function AddUserModal({ onClose, onSaved, departments, teams, practiceAreas, allStaff = [], editingStaff }) {
  const [currentStep, setCurrentStep] = useState(1);
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [position, setPosition] = useState('');
  const [bio, setBio] = useState('');
  const [employeeId, setEmployeeId] = useState('');
  const [isVisible, setIsVisible] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [selectedTeam, setSelectedTeam] = useState('');
  const [selectedPracticeAreas, setSelectedPracticeAreas] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [removeExistingImage, setRemoveExistingImage] = useState(false);

  const [division, setDivision] = useState('legal');
  const [gender, setGender] = useState('');
  const [officeLocation, setOfficeLocation] = useState('');
  const [selectedRoles, setSelectedRoles] = useState(['staff']);
  const [leaveEnabled, setLeaveEnabled] = useState(true);
  const [hireDate, setHireDate] = useState('');
  const [confirmationDate, setConfirmationDate] = useState('');
  const [selectedTeamLeadId, setSelectedTeamLeadId] = useState('');
  const [selectedLineManagerId, setSelectedLineManagerId] = useState('');

  const reportingStaffId = editingStaff ? editingStaff._id : null;
  const reportingOptions = useMemo(
    () => (allStaff || []).filter((staffMember) => staffMember._id !== reportingStaffId),
    [allStaff, reportingStaffId]
  );

  const selectedDepartmentMeta = useMemo(
    () => departments?.find((d) => String(d._id) === String(selectedDepartment)),
    [departments, selectedDepartment]
  );

  /** Litigation (or any dept with courtDiaryScope `team`) must have Staff.team for court diary isolation. */
  const teamRequiredForCourtDiary = useMemo(() => {
    if (!selectedDepartmentMeta) return false;
    if (selectedDepartmentMeta.courtDiaryScope === 'team') return true;
    if (selectedDepartmentMeta.courtDiaryScope === 'department') return false;
    return /litigation/i.test(String(selectedDepartmentMeta.name || ''));
  }, [selectedDepartmentMeta]);

  const selectedTeamOptionFallback = useMemo(() => {
    if (!selectedTeam || !Array.isArray(teams)) return null;
    if (filteredTeams.some((t) => String(t._id) === String(selectedTeam))) return null;
    return teams.find((t) => String(t._id) === String(selectedTeam)) || null;
  }, [selectedTeam, teams, filteredTeams]);

  const toggleRole = (role) => {
    if (role === 'staff') return;
    setSelectedRoles((prev) => {
      if (prev.includes(role)) {
        const next = prev.filter((item) => item !== role);
        return next.length ? next : ['staff'];
      }
      return Array.from(new Set([...prev, role]));
    });
  };

  const hasRole = (role) => selectedRoles.includes(role);

  const togglePracticeArea = (id) => {
    setSelectedPracticeAreas((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://puc-backend.vercel.app';
  const { getAuthHeaders } = useAdminAuth();

  // Run before paint so department/team state is correct before the filter effect below.
  // Otherwise that effect can still see an empty department and clear the team on open.
  useLayoutEffect(() => {
    if (editingStaff) {
      setCurrentStep(1);
      setFirstName(editingStaff.firstName || '');
      setLastName(editingStaff.lastName || '');
      setEmail(editingStaff.email || '');
      setPhoneNumber(editingStaff.phoneNumber || '');
      setPosition(editingStaff.position || '');
      setBio(editingStaff.bio || '');
      setEmployeeId(editingStaff.employeeId || '');
      setIsVisible(editingStaff.isVisible !== false);
      setDivision(editingStaff.division || 'legal');
      setGender(editingStaff.gender || '');
      setOfficeLocation(editingStaff.officeLocation || '');
      const incomingRoles = Array.isArray(editingStaff.roles) && editingStaff.roles.length
        ? Array.from(new Set(['staff', ...editingStaff.roles]))
        : ['staff'];
      setSelectedRoles(incomingRoles);
      setLeaveEnabled(editingStaff.leaveEnabled !== false);
      setHireDate(editingStaff.hireDate ? editingStaff.hireDate.slice(0, 10) : '');
      setConfirmationDate(editingStaff.confirmationDate ? editingStaff.confirmationDate.slice(0, 10) : '');
      setSelectedTeamLeadId(editingStaff.teamLeadId?._id || editingStaff.teamLeadId || '');
      setSelectedLineManagerId(editingStaff.lineManagerId?._id || editingStaff.lineManagerId || '');
      setSelectedDepartment(editingStaff.department?._id || editingStaff.department || '');
      setSelectedTeam(editingStaff.team?._id || editingStaff.team || '');
      setSelectedPracticeAreas(
        (editingStaff.practiceAreas || []).map((pa) => pa?._id || pa).filter(Boolean)
      );
      setSelectedFile(null);
      setRemoveExistingImage(false);
      setPreviewUrl('');
    } else {
      setCurrentStep(1);
      setFirstName('');
      setLastName('');
      setEmail('');
      setPhoneNumber('');
      setPosition('');
      setBio('');
      setEmployeeId('');
      setIsVisible(true);
      setDivision('legal');
      setGender('');
      setOfficeLocation('');
      setSelectedRoles(['staff']);
      setLeaveEnabled(true);
      setHireDate('');
      setConfirmationDate('');
      setSelectedTeamLeadId('');
      setSelectedLineManagerId('');
      setSelectedDepartment('');
      setSelectedTeam('');
      setSelectedPracticeAreas([]);
      setSelectedFile(null);
      setRemoveExistingImage(false);
      setPreviewUrl('');
    }
  }, [editingStaff]);

  useEffect(() => {
    if (!selectedDepartment) {
      setFilteredTeams([]);
      setSelectedTeam('');
      return;
    }
    if (!Array.isArray(teams)) {
      setFilteredTeams([]);
      return;
    }
    const filtered = teams.filter((t) => {
      const deptId = t.department?._id || t.department;
      // Teams scoped to this department, plus unassigned teams (no department set),
      // which are available under any department. Avoids an empty dropdown when the
      // org's teams aren't linked to departments.
      if (!deptId) return true;
      return String(deptId) === String(selectedDepartment);
    });
    setFilteredTeams(filtered);

    // The team a staffer was saved with must survive editing even when the teams
    // data doesn't link team→department (or loads after prefill). Preserve it as long
    // as we're still on the department they were saved under; selectedTeamOptionFallback
    // renders it as an option. It only clears when the user changes the department.
    const editStaffTeamId = String(editingStaff?.team?._id || editingStaff?.team || '');
    const editStaffDeptId = String(editingStaff?.department?._id || editingStaff?.department || '');

    setSelectedTeam((prev) => {
      if (!prev) return prev;
      if (editStaffTeamId && String(prev) === editStaffTeamId && String(selectedDepartment) === editStaffDeptId) {
        return prev;
      }
      if (filtered.length > 0) {
        const stillValid = filtered.some((t) => String(t._id) === String(prev));
        return stillValid ? prev : '';
      }
      if (!Array.isArray(teams)) return prev;
      const teamDoc = teams.find((t) => String(t._id) === String(prev));
      if (!teamDoc) return '';
      const tid = teamDoc.department?._id || teamDoc.department;
      const belongsHere = String(tid || '') === String(selectedDepartment);
      return belongsHere ? prev : '';
    });
  }, [selectedDepartment, teams, editingStaff]);

  useEffect(() => {
    if (selectedFile) {
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    }
    setPreviewUrl('');
    return undefined;
  }, [selectedFile]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (teamRequiredForCourtDiary && !selectedTeam) {
      toast.error('Select a team for this department. Court diary is scoped per team for Litigation.');
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('firstName', firstName.trim());
      formData.append('lastName', lastName.trim());
      formData.append('email', email);
      formData.append('phoneNumber', phoneNumber);
      formData.append('position', position);
      formData.append('bio', bio);
      if (selectedDepartment !== undefined) {
        formData.append('department', selectedDepartment ?? '');
      }

      if (selectedTeam !== undefined) {
        formData.append('team', selectedTeam ?? '');
      }

      const normalizedEmployeeId = employeeId.trim();

      if (selectedPracticeAreas.length > 0) {
        selectedPracticeAreas.forEach((pa) => {
        formData.append('practiceAreas', pa);
      });
      } else {
        formData.append('practiceAreas', '');
      }

      formData.append('roles', selectedRoles.join(','));

      formData.append('division', division);
      // Only send a valid value — the schema enum rejects '' (use unset instead of empty).
      if (gender) formData.append('gender', gender);
      formData.append('leaveEnabled', leaveEnabled ? 'true' : 'false');

      if (officeLocation) {
        formData.append('officeLocation', officeLocation);
      } else if (editingStaff?.officeLocation) {
        formData.append('officeLocation', '');
      }

      if (hireDate) {
        formData.append('hireDate', hireDate);
      } else if (editingStaff?.hireDate && !hireDate) {
        formData.append('hireDate', '');
      }

      if (confirmationDate) {
        formData.append('confirmationDate', confirmationDate);
      } else if (editingStaff?.confirmationDate && !confirmationDate) {
        formData.append('confirmationDate', '');
      }

      if (selectedTeamLeadId) {
        formData.append('teamLeadId', selectedTeamLeadId);
      } else if (editingStaff && !selectedTeamLeadId) {
        formData.append('teamLeadId', '');
      }

      if (selectedLineManagerId) {
        formData.append('lineManagerId', selectedLineManagerId);
      } else if (editingStaff && !selectedLineManagerId) {
        formData.append('lineManagerId', '');
      }

      if (normalizedEmployeeId) {
        formData.append('employeeId', normalizedEmployeeId);
      } else if (editingStaff?.employeeId) {
        formData.append('employeeId', '');
      }

      formData.append('isVisible', isVisible ? 'true' : 'false');

      if (selectedFile) {
        formData.append('profilePhoto', selectedFile);
      }

      if (removeExistingImage && !selectedFile) {
        formData.append('removeImage', 'true');
      }

      const url = editingStaff
        ? `${backendUrl}/api/staff/${editingStaff._id}`
        : `${backendUrl}/api/staff`;

      const method = editingStaff ? 'PUT' : 'POST';

      const requestOptions = {
        method,
        cache: 'no-store',
        credentials: 'include',
        headers: getAuthHeaders(),
        body: formData,
      };

      const res = await fetch(url, requestOptions);

      const data = await res.json().catch(() => ({}));
      
      if (res.ok) {
        toast.success(`Staff member ${editingStaff ? 'updated' : 'created'} successfully!`);
        onSaved?.();
      } else {
        console.error('Failed to save staff:', data);
        toast.error(data.message || data.error || 'Failed to save staff.');
      }
    } catch (err) {
      console.error('❌ Upload error:', err);
      toast.error(err.message || 'Failed to upload the staff record.');
    } finally {
      setLoading(false);
    }
  };

  const nextStep = (e) => {
    if (e) e.preventDefault();
    // Validate current step before proceeding - website only needs basic info
    if (currentStep === 1) {
      const requiredFieldsFilled =
        firstName.trim() &&
        lastName.trim() &&
        email.trim() &&
        phoneNumber.trim() &&
        position.trim();

      if (!requiredFieldsFilled) {
        toast.warn('Please provide the required personal information.');
        return;
      }
    }
    
    if (currentStep < stepCount) setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const steps = [
    {
      label: 'Personal Info',
      description: 'Core contact and profile details',
    },
    {
      label: 'Website & Leave',
      description: 'Departments, responsibilities, visibility',
    },
  ];
  const stepCount = steps.length;
  const showCurrentPhoto = Boolean(editingStaff?.profilePhoto && !removeExistingImage && !selectedFile);
  const showPreview = Boolean(previewUrl);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !loading) onClose?.(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose, loading]);

  return (
    <div className={`${u.root} ${m.scrim}`} onMouseDown={(e) => { if (e.target === e.currentTarget && !loading) onClose?.(); }}>
      <form onSubmit={handleSubmit} className={m.sheet} role="dialog" aria-modal="true" aria-labelledby="staff-modal-title">
        <div className={m.top}>
          <div className={m.titles}>
            <p className={u.eyebrow}>Team Member</p>
            <h2 id="staff-modal-title" className={u.title} style={{ fontSize: 'clamp(26px, 3.4vw, 38px)' }}>
              {editingStaff ? 'Edit Staff Member' : 'Add Staff Member'}
            </h2>
            <p className={u.sub} style={{ fontSize: 15.5 }}>
              Capture both public-facing details and leave-management responsibilities in one place.
            </p>
          </div>
          <button type="button" onClick={onClose} className={m.close} aria-label="Close add staff modal">×</button>
        </div>

        <ol className={m.steps} aria-label="Progress">
          {steps.map((step, index) => {
            const state = index + 1 === currentStep ? 'active' : index + 1 < currentStep ? 'done' : 'todo';
            return (
              <li key={step.label} className={m.step} data-state={state} aria-current={state === 'active' ? 'step' : undefined} style={index < stepCount - 1 ? undefined : { flex: 'none' }}>
                <span className={m.num}>{state === 'done' ? <Check size={18} aria-hidden="true" /> : index + 1}</span>
                <span className={m.stepText}>
                  <b>{step.label}</b>
                  <span>{step.description}</span>
                </span>
                {index < stepCount - 1 && <span className={m.bar} data-on={index + 1 < currentStep} aria-hidden="true" />}
              </li>
            );
          })}
        </ol>

        <div className={m.body}>
          {currentStep === 1 && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className={m.sectionHead}>
                <div>
                  <h3 className={u.h2}>Personal information</h3>
                  <p>These details power the contact cards and staff directory listings.</p>
                </div>
                {editingStaff?.staffCode && <span className={m.code}>ID · {editingStaff.staffCode}</span>}
              </div>

              <div className={m.grid}>
                <div className={m.field}>
                  <label htmlFor="su-empid">Employee ID (optional)</label>
                  <input id="su-empid" type="text" value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} placeholder="e.g. PUC-042" />
                </div>
                <div className={m.field}>
                  <label htmlFor="su-position">Position</label>
                  <input id="su-position" type="text" value={position} onChange={(e) => setPosition(e.target.value)} required placeholder="Lead Associate" />
                </div>
                <div className={m.field}>
                  <label htmlFor="su-first">First name</label>
                  <input id="su-first" type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required placeholder="Ada" />
                </div>
                <div className={m.field}>
                  <label htmlFor="su-last">Last name</label>
                  <input id="su-last" type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required placeholder="Obi" />
                </div>
                <div className={m.field}>
                  <label htmlFor="su-email">Email address</label>
                  <input id="su-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="ada@paulusoro.com" />
                </div>
                <div className={m.field}>
                  <label htmlFor="su-phone">Phone number</label>
                  <input id="su-phone" type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required placeholder="(+234) 801 234 5678" />
                </div>
                <div className={m.field}>
                  <label htmlFor="su-gender">Gender</label>
                  <select id="su-gender" value={gender} onChange={(e) => setGender(e.target.value)}>
                    <option value="">Not specified</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  <p className={m.hint}>Used for entitlements like maternity/paternity leave.</p>
                </div>
                <div className={m.field}>
                  <label htmlFor="su-office">Primary office / branch</label>
                  <select id="su-office" value={officeLocation} onChange={(e) => setOfficeLocation(e.target.value)}>
                    {OFFICE_OPTIONS.map((opt) => (
                      <option key={opt.value || 'unset'} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                  <p className={m.hint}>PUC Lagos, Abuja, or Uyo — used for directory and onboarding. Leave unset if not applicable yet.</p>
                </div>
              </div>

              <div className={m.field}>
                <label htmlFor="su-bio">Short bio</label>
                <textarea id="su-bio" value={bio} onChange={(e) => setBio(e.target.value)} placeholder="Summarise their expertise and notable achievements..." />
              </div>

              <div className={m.grid}>
                <div className={m.field}>
                  <label htmlFor="su-division">Division</label>
                  <select id="su-division" value={division} onChange={(e) => setDivision(e.target.value)}>
                    {DIVISIONS.map((option) => (
                      <option key={option.value} value={option.value}>{option.label}</option>
                    ))}
                  </select>
                  <p className={m.hint}>Admin staff do not appear on the public website and route approvals directly to HR.</p>
                </div>
                <div className={m.field}>
                  <span className={m.lab}>Leave access</span>
                  <div className={m.switchRow}>
                    <div id="su-leave-label">
                      <b>{leaveEnabled ? 'Enabled' : 'Disabled'}</b>
                      <span className="t" style={{ display: 'block', fontSize: 14, color: 'var(--muted)' }}>{leaveEnabled ? 'Enabled for leave management' : 'Disabled (cannot log into leave portal)'}</span>
                    </div>
                    <Switch on={leaveEnabled} onToggle={() => setLeaveEnabled((prev) => !prev)} labelId="su-leave-label" />
                  </div>
                  <p className={m.hint}>Disable access for contractors or consultants who should not request leave.</p>
                </div>
              </div>

              <div className={m.field}>
                <span className={m.lab} id="su-roles">Responsibilities &amp; additional access</span>
                <p className={m.hint}>Staff role is always included. Toggle extra responsibilities below.</p>
                <div className={m.chips} role="group" aria-labelledby="su-roles">
                  {ROLE_OPTIONS.map((role) => {
                    const active = hasRole(role.value);
                    return (
                      <button key={role.value} type="button" className={m.chip} aria-pressed={active} onClick={() => toggleRole(role.value)} title={role.description}>
                        {active && <Check aria-hidden="true" />}
                        {role.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className={m.photo}>
                <div className={m.field}>
                  <span className={m.lab}>Profile photo</span>
                  <div className={m.shot}>
                    {(showPreview || showCurrentPhoto) ? (
                      <img src={showPreview ? previewUrl : editingStaff.profilePhoto} alt="Profile preview" />
                    ) : (
                      <div className={m.noShot}>No photo selected</div>
                    )}
                  </div>
                </div>
                <div className={m.drop} style={{ alignSelf: 'end' }}>
                  <b>Upload profile photo</b>
                  <p>JPG or PNG, at least 600×600px for crisp results (max 5MB).</p>
                  <input
                    id="su-photo"
                    type="file"
                    accept="image/*"
                    className={m.file}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFile(file);
                        setRemoveExistingImage(false);
                      }
                    }}
                  />
                  <label htmlFor="su-photo" className={m.pick}>Choose image…</label>
                  {selectedFile && <p>Selected file: {selectedFile.name}</p>}
                  {showCurrentPhoto && (
                    <button type="button" className={`${m.link} ${m.danger}`} onClick={() => setRemoveExistingImage(true)}>Remove current photo</button>
                  )}
                  {removeExistingImage && !selectedFile && (
                    <p className={m.danger}>Photo will be removed unless you upload a new one.</p>
                  )}
                </div>
              </div>
            </section>
          )}

          {currentStep === 2 && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
              <div className={m.sectionHead}>
                <div>
                  <h3 className={u.h2}>Website placement</h3>
                  <p>Control where this profile appears by selecting the right department, team, and practice areas.</p>
                </div>
              </div>

              <div className={m.grid}>
                <div className={m.field}>
                  <label htmlFor="su-dept">Primary department</label>
                  <select id="su-dept" value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)}>
                    <option value="">Select department</option>
                    {departments?.map((d) => (
                      <option key={d._id} value={d._id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div className={m.field}>
                  <label htmlFor="su-team">Team{teamRequiredForCourtDiary ? ' (required)' : ' (optional)'}</label>
                  {teamRequiredForCourtDiary ? (
                    <p className={m.hint}>Litigation court diary is visible only within the selected team (e.g. ECT/CARI vs FACT).</p>
                  ) : null}
                  <select id="su-team" value={selectedTeam} onChange={(e) => setSelectedTeam(e.target.value)} disabled={!selectedDepartment}>
                    <option value="">Select team</option>
                    {selectedTeamOptionFallback && (
                      <option value={selectedTeamOptionFallback._id}>{selectedTeamOptionFallback.name}</option>
                    )}
                    {filteredTeams?.map((t) => (
                      <option key={t._id} value={t._id}>{t.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className={m.field}>
                <span className={m.lab} id="su-areas">Practice areas</span>
                <div className={m.areas} role="group" aria-labelledby="su-areas">
                  {practiceAreas?.length ? (
                    practiceAreas.map((pa) => {
                      const id = pa._id || pa.id;
                      const isSelected = selectedPracticeAreas.includes(id);
                      return (
                        <button key={id} type="button" className={m.area} aria-pressed={isSelected} onClick={() => togglePracticeArea(id)}>
                          <span>{pa.name || pa.label}</span>
                          <span className={m.tick} aria-hidden="true"><Check /></span>
                        </button>
                      );
                    })
                  ) : (
                    <p className={m.hint}>No practice areas configured yet.</p>
                  )}
                </div>
              </div>

              <div className={m.grid}>
                <div className={m.field}>
                  <label htmlFor="su-lead">Team lead</label>
                  <select id="su-lead" value={selectedTeamLeadId} onChange={(e) => setSelectedTeamLeadId(e.target.value)}>
                    <option value="">No team lead</option>
                    {reportingOptions.map((staffMember) => (
                      <option key={staffMember._id} value={staffMember._id}>
                        {`${staffMember.staffCode || ''} ${staffMember.firstName} ${staffMember.lastName}`.trim()}
                      </option>
                    ))}
                  </select>
                  <p className={m.hint}>Select who approves first. Staff can submit requests even if they are a team lead.</p>
                </div>
                <div className={m.field}>
                  <label htmlFor="su-manager">Line manager</label>
                  <select id="su-manager" value={selectedLineManagerId} onChange={(e) => setSelectedLineManagerId(e.target.value)}>
                    <option value="">No line manager</option>
                    {reportingOptions.map((staffMember) => (
                      <option key={staffMember._id} value={staffMember._id}>
                        {`${staffMember.staffCode || ''} ${staffMember.firstName} ${staffMember.lastName}`.trim()}
                      </option>
                    ))}
                  </select>
                  <p className={m.hint}>Line managers approve after team leads unless the requester is their own line manager.</p>
                </div>
                <div className={m.field}>
                  <label htmlFor="su-hire">Hire date</label>
                  <input id="su-hire" type="date" value={hireDate} onChange={(e) => setHireDate(e.target.value)} />
                </div>
                <div className={m.field}>
                  <label htmlFor="su-confirm">Confirmation date</label>
                  <input id="su-confirm" type="date" value={confirmationDate} onChange={(e) => setConfirmationDate(e.target.value)} />
                </div>
              </div>

              <div className={m.switchRow}>
                <div id="su-visible-label">
                  <b>Visible on public website</b>
                  <span className="t" style={{ display: 'block', fontSize: 14.5, color: 'var(--muted)' }}>Toggle off to hide this profile without deleting their record.</span>
                </div>
                <Switch on={isVisible} onToggle={() => setIsVisible((prev) => !prev)} labelId="su-visible-label" />
              </div>
            </section>
          )}
        </div>

        <footer className={m.foot}>
          <p className={m.count}>Step {currentStep} of {stepCount}</p>
          <div className={m.btns}>
            <button type="button" onClick={onClose} className={u.ghost}>Cancel</button>
            {currentStep > 1 && (
              <button type="button" onClick={prevStep} className={u.ghost}>← Previous</button>
            )}
            {currentStep < stepCount ? (
              <button type="button" onClick={nextStep} className={u.btn}>Next →</button>
            ) : (
              <button type="submit" disabled={loading} className={u.btn}>
                {loading ? (editingStaff ? 'Updating…' : 'Creating…') : editingStaff ? '✓ Save changes' : '✓ Create staff'}
              </button>
            )}
          </div>
        </footer>
      </form>
    </div>
  );
}
