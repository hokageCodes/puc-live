'use client';

import { useEffect, useState } from 'react';
import { useParams, usePathname, useRouter } from 'next/navigation';
import { useLeaveAuth, useLeaveGuard } from '../../../components/leave/LeaveAuthContext';
import { ApiError, diaryApi } from '../../../utils/api';
import {
  COURT_DROPDOWN_GROUPS,
  COURT_OTHER_VALUE,
  mergeCourtFromForm,
  splitCourtForForm,
} from '../../../data/nigerianCourts';
import { DiaryConflictModal } from '../DiaryConflictModal.jsx';
import {
  partitionByCreator,
  SelfCalendarConflictMessage,
  SelfSemanticConflictMessage,
  staffIdFromUser,
  TeammateCalendarConflictMessage,
  TeammateSemanticConflictMessage,
} from '../diaryConflictCopy.jsx';
import { useDiaryDuplicatePreview } from '../useDiaryDuplicatePreview';
import Sheet from '../../../components/diary/new/Sheet';

export default function DiaryEntryPage() {
  const { isAuthenticated } = useLeaveGuard({
    preserveNext: true,
    loginPath: '/diary/login',
  });
  const { status, user } = useLeaveAuth();
  const { id } = useParams();
  const entryId = id ? String(id) : '';
  const router = useRouter();
  const diaryBase = usePathname()?.startsWith('/hub') ? '/hub/diary' : '/diary';
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [baseline, setBaseline] = useState({ date: '', time: '' });
  const [blockingSemantic, setBlockingSemantic] = useState([]);
  const [blockingTeam, setBlockingTeam] = useState([]);
  const [acknowledgeDuplicate, setAcknowledgeDuplicate] = useState(false);
  const [acknowledgeTeamOverlap, setAcknowledgeTeamOverlap] = useState(false);
  const [conflictModal, setConflictModal] = useState(null);
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (!isAuthenticated || !id) return;
    const run = async () => {
      try {
        setLoading(true);
        setError('');
        const entry = await diaryApi.getEntry(id);
        const { courtSelect, courtOther } = splitCourtForForm(entry.court || '');
        const appearanceDate = entry.appearanceDate
          ? new Date(entry.appearanceDate).toISOString().slice(0, 10)
          : '';
        setForm({
          matterTitle: entry.matterTitle || '',
          matterRef: entry.matterRef || '',
          courtSelect,
          courtOther,
          appearanceDate,
          appearanceTime: entry.appearanceTime || '',
          notes: entry.notes || '',
          status: entry.status || '',
        });
        setBaseline({
          date: appearanceDate,
          time: entry.appearanceTime || '',
        });
      } catch (err) {
        setError(err.message || 'Failed to load entry.');
      } finally {
        setLoading(false);
      }
    };
    run();
  }, [id, isAuthenticated]);

  const preview = useDiaryDuplicatePreview(form || {}, {
    excludeEntryId: entryId || undefined,
    baselineDate: baseline.date,
    baselineTime: baseline.time,
  });

  const myId = staffIdFromUser(user);

  useEffect(() => {
    if (!form) return;
    setAcknowledgeDuplicate(false);
    setAcknowledgeTeamOverlap(false);
    setBlockingSemantic([]);
    setBlockingTeam([]);
    setConflictModal(null);
  }, [form?.matterTitle, form?.matterRef, form?.courtSelect, form?.courtOther, form?.appearanceDate, form?.appearanceTime]);

  if (status === 'loading' || status === 'authenticating' || !isAuthenticated || loading) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-8 text-sm text-slate-600 shadow-sm">
        Loading entry...
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="flex min-h-0 flex-1 items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-8 text-sm text-red-600 shadow-sm">
        {error || 'Entry unavailable.'}
      </div>
    );
  }

  const semanticRows = blockingSemantic.length > 0 ? blockingSemantic : preview.semanticConflicts;
  const teamRows = blockingTeam.length > 0 ? blockingTeam : preview.teamSameDayEntries;
  const semanticBlock = semanticRows.length > 0;
  const teamBlock = preview.teamCalendarRequiresAck || blockingTeam.length > 0;

  const runUpdate = async (flags) => {
    if (!form.courtSelect) {
      setError('Please select a court.');
      return;
    }
    if (form.courtSelect === COURT_OTHER_VALUE && !form.courtOther.trim()) {
      setError('Please enter the venue for “Others (Tribunals or Arbitration)”.');
      return;
    }
    const court = mergeCourtFromForm(form.courtSelect, form.courtOther);
    if (!court) {
      setError('Please select a court or complete the Others field.');
      return;
    }
    if (!form.status) {
      setError('Please select status.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const payload = {
        matterTitle: form.matterTitle,
        matterRef: form.matterRef,
        court,
        appearanceDate: form.appearanceDate,
        appearanceTime: form.appearanceTime,
        nextHearingDate: '',
        notes: form.notes,
        status: form.status,
      };
      if (flags.semantic || acknowledgeDuplicate) payload.acknowledgeDuplicate = true;
      if (flags.team || acknowledgeTeamOverlap) payload.acknowledgeTeamOverlap = true;
      await diaryApi.updateEntry(entryId, payload);
      router.push(diaryBase);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409 && err.code === 'DIARY_DUPLICATE') {
        const rows = Array.isArray(err.conflicts) ? err.conflicts : [];
        setBlockingSemantic(rows);
        setConflictModal({
          needsSemanticAck: true,
          needsTeamAck: false,
          court,
          semanticRows: rows,
          teamRows: [],
        });
      } else if (err instanceof ApiError && err.status === 409 && err.code === 'DIARY_TEAM_CALENDAR') {
        const rows = Array.isArray(err.conflicts) ? err.conflicts : [];
        setBlockingTeam(rows);
        setConflictModal({
          needsSemanticAck: false,
          needsTeamAck: true,
          court,
          semanticRows: [],
          teamRows: rows,
        });
      } else {
        setError(err.message || 'Failed to update entry.');
      }
    } finally {
      setSaving(false);
    }
  };

  const onSave = async (event) => {
    event.preventDefault();
    if (saving) return;
    if (!form.courtSelect) {
      setError('Please select a court.');
      return;
    }
    if (form.courtSelect === COURT_OTHER_VALUE && !form.courtOther.trim()) {
      setError('Please enter the venue for “Others (Tribunals or Arbitration)”.');
      return;
    }
    const court = mergeCourtFromForm(form.courtSelect, form.courtOther);
    if (!court) {
      setError('Please select a court or complete the Others field.');
      return;
    }
    if (!form.status) {
      setError('Please select status.');
      return;
    }

    const needsSemanticAck = semanticBlock && !acknowledgeDuplicate;
    const needsTeamAck = teamBlock && !acknowledgeTeamOverlap;

    if (needsSemanticAck || needsTeamAck) {
      setConflictModal({
        needsSemanticAck,
        needsTeamAck,
        court,
        semanticRows,
        teamRows,
      });
      return;
    }

    await runUpdate({ semantic: false, team: false });
  };

  const closeConflictModal = () => {
    setConflictModal(null);
    setBlockingSemantic([]);
    setBlockingTeam([]);
  };

  const confirmConflictModal = async () => {
    if (!conflictModal) return;
    const { needsSemanticAck, needsTeamAck } = conflictModal;
    if (needsSemanticAck) setAcknowledgeDuplicate(true);
    if (needsTeamAck) setAcknowledgeTeamOverlap(true);
    setConflictModal(null);
    await runUpdate({
      semantic: needsSemanticAck,
      team: needsTeamAck,
    });
  };

  const onDelete = async () => {
    if (!window.confirm('Delete this diary entry?')) return;
    setSaving(true);
    setError('');
    try {
      await diaryApi.deleteEntry(entryId);
      router.push(diaryBase);
    } catch (err) {
      setError(err.message || 'Failed to delete entry.');
      setSaving(false);
    }
  };

  const candidateMatter = {
    matterTitle: form.matterTitle,
    matterRef: form.matterRef,
    court: conflictModal?.court || '',
  };

  const modalBody = conflictModal ? (
    <div className="space-y-4">
      {conflictModal.needsSemanticAck && (
        <div>
          {(() => {
            const { others, mine } = partitionByCreator(conflictModal.semanticRows, myId);
            const refRow = others[0] || mine[0];
            if (!refRow) return null;
            if (others.length > 0) {
              return (
                <TeammateSemanticConflictMessage
                  row={others[0]}
                  appearanceDateIso={form.appearanceDate}
                  candidate={candidateMatter}
                />
              );
            }
            return (
              <SelfSemanticConflictMessage
                appearanceDateIso={form.appearanceDate}
                candidate={candidateMatter}
                row={refRow}
              />
            );
          })()}
        </div>
      )}
      {conflictModal.needsTeamAck && (
        <div>
          {(() => {
            const { others } = partitionByCreator(conflictModal.teamRows, myId);
            const allRows = conflictModal.teamRows;
            if (others.length > 0) {
              return (
                <TeammateCalendarConflictMessage
                  row={others[0]}
                  appearanceDateIso={form.appearanceDate}
                  candidateCourt={conflictModal.court}
                  candidateTime={form.appearanceTime}
                  allRows={allRows}
                />
              );
            }
            return (
              <SelfCalendarConflictMessage
                appearanceDateIso={form.appearanceDate}
                court={conflictModal.court}
                appearanceTime={form.appearanceTime}
                teamRows={allRows}
              />
            );
          })()}
        </div>
      )}
    </div>
  ) : null;

  const f = {
    form,
    set: (name, value) => setForm((prev) => ({ ...prev, [name]: value })),
    setCourt: (value) =>
      setForm((prev) => ({
        ...prev,
        courtSelect: value,
        courtOther: value === COURT_OTHER_VALUE ? prev.courtOther : '',
      })),
    groups: COURT_DROPDOWN_GROUPS,
    OTHER: COURT_OTHER_VALUE,
    statuses: ['scheduled', 'held', 'adjourned', 'closed'],
    error,
    submitting: saving,
    onSubmit: onSave,
    onDelete,
    backHref: diaryBase,
    notices: { duplicate: semanticBlock, team: teamBlock },
  };

  return (
    <div className="mx-auto flex min-h-0 w-full flex-1 flex-col overflow-y-auto overscroll-contain py-1">
      <Sheet f={f} title="Edit diary entry" sub="Update this hearing in the team diary." />

      <DiaryConflictModal
        open={Boolean(conflictModal)}
        title="Confirm diary entry"
        onClose={closeConflictModal}
        onProceed={confirmConflictModal}
      >
        {modalBody}
      </DiaryConflictModal>
    </div>
  );
}
