'use client';

import { useMemo } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useLeaveAuth } from '../../components/leave/LeaveAuthContext';
import Index from '../../components/leave/nav/Index';
import { NAV_ITEMS } from '../../components/leave/nav/nav';

const AUTH_FREE_ROUTES = ['/leave/login', '/leave/activate', '/leave/forgot', '/leave/reset'];

export default function LeaveShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, status } = useLeaveAuth();

  const skipShell = AUTH_FREE_ROUTES.some((route) => pathname?.startsWith(route));
  const isLoading = status === 'loading' || status === 'authenticating';

  const filteredNav = useMemo(() => {
    if (skipShell) return [];
    if (!Array.isArray(user?.roles) || user.roles.length === 0) {
      return NAV_ITEMS.filter((item) => !item.roles);
    }
    return NAV_ITEMS.filter(
      (item) => !item.roles || item.roles.some((role) => user.roles.includes(role))
    );
  }, [skipShell, user?.roles]);

  if (skipShell) {
    return <>{children}</>;
  }

  const handleSignOut = () => {
    signOut();
    router.replace('/leave/login');
  };

  // The most specific page wins, so "Approvals" is not lit while on its history page.
  const isActive = (href) => {
    if (!pathname) return false;
    if (pathname === href) return true;
    if (!pathname.startsWith(href + '/')) return false;
    return !filteredNav.some((other) => other.href !== href && pathname.startsWith(other.href));
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <Index items={filteredNav} isActive={isActive} pathname={pathname} user={user} onSignOut={handleSignOut} />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-[1800px] px-3 py-4 sm:px-5 lg:px-6">
          {isLoading ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-600">
              Loading your workspace…
            </div>
          ) : (
            children
          )}
        </div>
      </main>
    </div>
  );
}
