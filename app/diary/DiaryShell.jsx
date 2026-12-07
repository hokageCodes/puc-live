'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useLeaveAuth } from '../../components/leave/LeaveAuthContext';
import { leaveUserInitials } from '../../utils/diaryUserDisplay';
import DiaryHeader from '../../components/diary/header/Index';

const AUTH_FREE_ROUTES = ['/diary/login'];

export default function DiaryShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut, status, user } = useLeaveAuth();
  const isLoading = status === 'loading' || status === 'authenticating';
  const skipShell = AUTH_FREE_ROUTES.some((route) => pathname?.startsWith(route));

  const handleSignOut = () => {
    signOut();
    const returnTo = pathname && pathname.startsWith('/diary') ? pathname : '/diary';
    router.replace(`/diary/login?next=${encodeURIComponent(returnTo)}`);
  };

  if (skipShell) {
    return <>{children}</>;
  }

  const initials = leaveUserInitials(user);
  const displayName = user
    ? [user.firstName, user.lastName].filter(Boolean).join(' ').trim() || 'Account'
    : '';
  const chromeCtx = { pathname, user, initials, displayName, signOut: handleSignOut };

  return (
    <div className="flex h-dvh max-h-dvh min-h-0 flex-col overflow-hidden bg-slate-100">
      <DiaryHeader ctx={chromeCtx} />
      <div className="flex min-h-0 flex-1 flex-col px-[max(1rem,env(safe-area-inset-left))] py-3 pr-[max(1rem,env(safe-area-inset-right))] sm:px-6 sm:py-4 lg:px-8">
        <main className="mx-auto flex min-h-0 w-full max-w-[1800px] flex-1 flex-col">
          {isLoading ? (
            <div className="flex min-h-0 flex-1 items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-8 text-sm text-slate-600 shadow-sm">
              Loading diary workspace...
            </div>
          ) : (
            <div className="flex min-h-0 flex-1 flex-col">{children}</div>
          )}
        </main>
      </div>
    </div>
  );
}
