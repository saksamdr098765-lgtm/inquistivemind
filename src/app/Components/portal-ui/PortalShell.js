"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, LogOut, ExternalLink, ChevronRight } from "lucide-react";
import useAuthStore from "@/store/authStore";
import { useLogoutMutation } from "@/app/mutations/AuthenticationMutations";

function getInitials(name, fallback = "U") {
  if (!name || typeof name !== "string") return fallback;
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return fallback;
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function isRouteActive(pathname, item) {
  if (!pathname) return false;
  if (item.exact) return pathname === item.href;
  if (pathname === item.href || pathname.startsWith(item.href + "/")) return true;
  if (Array.isArray(item.matchPrefixes)) {
    return item.matchPrefixes.some(
      (prefix) => pathname === prefix || pathname.startsWith(prefix + "/")
    );
  }
  return false;
}

function SidebarContent({
  roleLabel,
  brandSubtitle,
  navGroups,
  pathname,
  user,
  profileHref,
  onLogout,
  isLoggingOut,
  onCloseMobile,
  fallbackInitial,
  fallbackName,
}) {
  const avatarUrl = user?.profileImage?.url || (typeof user?.profileImage === "string" ? user.profileImage : "");
  const initials = getInitials(user?.fullName || user?.name, fallbackInitial);

  return (
    <div className="flex h-full flex-col bg-white">
      {/* Brand header */}
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 px-4">
        <Link
          href={navGroups[0]?.items[0]?.href || "/"}
          className="flex min-w-0 items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60 rounded-lg"
        >
          <img
            src="/icon1.webp"
            alt="Inquisitive Mind Academy"
            className="h-8 w-8 shrink-0 rounded-lg border border-slate-200/80 bg-white object-contain p-0.5"
          />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-semibold leading-tight text-slate-900">
              Inquisitive Mind
            </p>
            <p className="truncate text-[11px] font-medium leading-tight text-slate-500">
              {brandSubtitle}
            </p>
          </div>
        </Link>

        {onCloseMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <span className="shrink-0 rounded-md bg-yellow-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-yellow-900">
            {roleLabel}
          </span>
        )}
      </div>

      {/* Grouped navigation */}
      <nav
        aria-label={`${roleLabel} navigation`}
        className="flex-1 overflow-y-auto px-3 py-3 space-y-5 custom-scrollbar"
      >
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              {group.label}
            </p>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isRouteActive(pathname, item);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative flex min-h-[40px] lg:min-h-[36px] items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60 ${
                        active
                          ? "bg-yellow-50 font-semibold text-slate-950"
                          : "font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                      }`}
                    >
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-yellow-500"
                        />
                      )}
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            active
                              ? "text-yellow-600"
                              : "text-slate-400 group-hover:text-slate-600"
                          }`}
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                      {item.badge !== undefined && item.badge !== null && item.badge > 0 && (
                        <span className="shrink-0 rounded-full bg-yellow-400/80 px-1.5 py-0.5 text-[10px] font-semibold tabular-nums text-slate-950">
                          {item.badge > 99 ? "99+" : item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        {/* External link */}
        <div className="border-t border-slate-100 pt-3">
          <Link
            href="/"
            className="flex min-h-[40px] lg:min-h-[36px] items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] font-medium text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60"
          >
            <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />
            <span className="truncate">Main Website</span>
          </Link>
        </div>
      </nav>

      {/* Account footer */}
      <div className="shrink-0 border-t border-slate-200/80 bg-slate-50/40 p-3">
        <Link
          href={profileHref}
          className="flex items-center gap-2.5 rounded-lg p-1.5 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60"
        >
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={user?.fullName || fallbackName}
              className="h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover object-top"
            />
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-yellow-300 bg-yellow-100 text-xs font-semibold text-yellow-900">
              {initials}
            </div>
          )}
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-semibold leading-tight text-slate-900">
              {user?.fullName || user?.name || fallbackName}
            </p>
            <p className="truncate text-[11px] leading-tight text-slate-500">
              {user?.email || roleLabel}
            </p>
          </div>
        </Link>

        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="mt-2 flex min-h-[38px] lg:min-h-[34px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition-colors hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5 shrink-0" />
          <span>{isLoggingOut ? "Signing out..." : "Sign out"}</span>
        </button>
      </div>
    </div>
  );
}

export default function PortalShell({
  roleLabel,
  brandSubtitle,
  navGroups,
  profileHref,
  fallbackInitial = "U",
  fallbackName = "User",
  homeHref,
  children,
}) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState(null);
  const mobileOpen = openPath === pathname;
  const setMobileOpen = useCallback(
    (next) => setOpenPath(next ? pathname : null),
    [pathname]
  );
  const user = useAuthStore((state) => state.user);
  const logoutMutation = useLogoutMutation();

  const closeMobile = useCallback(() => setOpenPath(null), []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKey = (e) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  // Derive active nav label for the slim top bar
  let activeItem = null;
  for (const group of navGroups) {
    for (const item of group.items) {
      if (isRouteActive(pathname, item)) {
        activeItem = item;
        break;
      }
    }
    if (activeItem) break;
  }

  const initials = getInitials(user?.fullName || user?.name, fallbackInitial);
  const avatarUrl = user?.profileImage?.url || (typeof user?.profileImage === "string" ? user.profileImage : "");

  return (
    <div className="flex min-h-screen w-full overflow-x-clip bg-[#F8FAFC] text-slate-900">
      {/* Desktop persistent sidebar (>= 1024px) */}
      <aside className="sticky top-0 hidden h-screen w-60 xl:w-64 shrink-0 border-r border-slate-200/80 bg-white lg:block">
        <SidebarContent
          roleLabel={roleLabel}
          brandSubtitle={brandSubtitle}
          navGroups={navGroups}
          pathname={pathname}
          user={user}
          profileHref={profileHref}
          onLogout={handleLogout}
          isLoggingOut={logoutMutation.isPending}
          fallbackInitial={fallbackInitial}
          fallbackName={fallbackName}
        />
      </aside>

      {/* Mobile slide-over drawer (< 1024px) */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={closeMobile}
              className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 320 }}
              className="fixed inset-y-0 left-0 z-10 w-[276px] max-w-[85vw] border-r border-slate-200 bg-white shadow-xl"
            >
              <SidebarContent
                roleLabel={roleLabel}
                brandSubtitle={brandSubtitle}
                navGroups={navGroups}
                pathname={pathname}
                user={user}
                profileHref={profileHref}
                onLogout={handleLogout}
                isLoggingOut={logoutMutation.isPending}
                onCloseMobile={closeMobile}
                fallbackInitial={fallbackInitial}
                fallbackName={fallbackName}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky slim top bar */}
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 bg-white/95 px-3 sm:px-6 lg:px-8 backdrop-blur-md">
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60 lg:hidden cursor-pointer"
            >
              <Menu className="h-4.5 w-4.5" />
            </button>

            <div className="flex min-w-0 items-center gap-1.5 text-sm">
              <Link
                href={homeHref || navGroups[0]?.items[0]?.href || "/"}
                className="hidden sm:inline-flex items-center gap-1.5 truncate font-medium text-slate-500 transition-colors hover:text-slate-900"
              >
                <span>{roleLabel}</span>
              </Link>
              <ChevronRight className="hidden sm:block h-3.5 w-3.5 shrink-0 text-slate-300" />
              <span className="truncate font-semibold text-slate-900">
                {activeItem?.name || brandSubtitle}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/"
              className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60"
            >
              <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              <span>Website</span>
            </Link>

            <Link
              href={profileHref}
              aria-label="Open profile"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-yellow-100 text-xs font-semibold text-yellow-900 transition-colors hover:border-yellow-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400/60"
            >
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={user?.fullName || fallbackName}
                  className="h-full w-full rounded-full object-cover object-top"
                />
              ) : (
                initials
              )}
            </Link>
          </div>
        </header>

        {/* Main workspace canvas */}
        <main className="mx-auto w-full max-w-[1400px] min-w-0 flex-1 px-3.5 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-7">
          {children}
        </main>
      </div>
    </div>
  );
}
