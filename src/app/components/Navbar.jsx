"use client";

import React, { memo, useCallback, useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useTheme } from "next-themes";
import Button from "./ui/Button";
import Container from "./ui/Container";
import { useAuth } from "@/context/AuthContext";
import { usePersonalization } from "../hooks/usePersonalization";
import StudentGlobalSearch from "./StudentGlobalSearch";
import { desktopNav, navGroups, standaloneLinks, isRouteActive } from "../lib/siteNavigation";
import {
  MagnifyingGlassIcon,
  Bars3Icon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/outline";

const iconButtonClass =
  "grid h-10 w-10 place-items-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white";

const navItemBase =
  "rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60";
const navItemIdle =
  "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white";
const navItemActive = "bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300";

function DesktopDropdown({ link, isOpen, onToggle, onClose, pathname, registerRef }) {
  const isActive = link.dropdown.some((item) => isRouteActive(pathname, item.href));
  return (
    <div className="relative" ref={registerRef}>
      <button
        type="button"
        onClick={onToggle}
        className={`flex items-center gap-1 ${navItemBase} ${isActive || isOpen ? navItemActive : navItemIdle}`}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {link.label}
        <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_18px_45px_rgba(15,23,42,0.14)] dark:border-slate-700 dark:bg-slate-900 dark:shadow-[0_18px_45px_rgba(0,0,0,0.36)]">
          {link.dropdown.map((item) => {
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex items-start gap-3 rounded-lg px-3 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${active ? navItemActive : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800"}`}
              >
                <span aria-hidden="true" className="mt-0.5 text-base">{item.icon}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span className="block text-xs text-slate-500 dark:text-slate-400">{item.description}</span>
                </span>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function MobileLink({ link, pathname, onNavigate }) {
  const active = isRouteActive(pathname, link.href);
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${active ? navItemActive : "text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900"}`}
    >
      <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-lg dark:bg-slate-800">{link.icon}</span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{link.label}</span>
        <span className="block text-xs text-slate-500 dark:text-slate-400">{link.description}</span>
      </span>
    </Link>
  );
}

export default memo(function Navbar() {
  const { user, logout, loading } = useAuth();
  const { resolvedTheme, setTheme } = useTheme();
  const { board, class: selectedClassData, isHydrated } = usePersonalization();
  const router = useRouter();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mounted, setMounted] = useState(false);
  const dropdownRefs = useRef({});
  const mobilePanelRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close any open menu when the route changes.
  useEffect(() => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const current = dropdownRefs.current[openDropdown];
      if (openDropdown && current && !current.contains(event.target)) setOpenDropdown(null);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [openDropdown]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key !== "Escape") return;
      setOpenDropdown(null);
      setMobileMenuOpen(false);
      setSearchOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Keep keyboard focus inside the mobile menu while it is open.
  useEffect(() => {
    if (!mobileMenuOpen || !mobilePanelRef.current) return undefined;
    const panel = mobilePanelRef.current;
    const focusable = panel.querySelectorAll("a[href], button:not([disabled])");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const handleTab = (event) => {
      if (event.key !== "Tab") return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", handleTab);
    first?.focus();
    return () => document.removeEventListener("keydown", handleTab);
  }, [mobileMenuOpen]);

  const toggleTheme = useCallback(() => {
    if (mounted) setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [mounted, resolvedTheme, setTheme]);

  const handleLogout = async () => {
    const result = await logout();
    if (result.success) router.push("/");
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const isDark = mounted && resolvedTheme === "dark";

  return (
    <nav
      aria-label="Main"
      className="stitch-nav sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/90"
    >
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-white focus:shadow-lg">Skip to main content</a>
      <Container>
        <div className="flex h-16 items-center gap-3">
          <Link href="/" className="group flex shrink-0 items-center gap-2 rounded-xl px-1 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60" aria-label="Target95+ home">
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-xl border border-blue-100 bg-blue-50 text-lg transition-transform duration-200 group-hover:-rotate-3 dark:border-blue-900/60 dark:bg-blue-950/60">🎯</span>
            <span className="text-[17px] font-black tracking-[-0.035em] text-slate-950 dark:text-white">Target95<span className="text-blue-600 dark:text-blue-400">+</span></span>
          </Link>

          {isHydrated && board && selectedClassData && (
            <div className="hidden shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-600 xl:flex dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300" title={`${board.toUpperCase()} / ${selectedClassData.title}`}>
              <span aria-hidden="true" className="text-blue-600 dark:text-blue-400">●</span>
              <span className="truncate">{board.toUpperCase()} · {selectedClassData.title}</span>
            </div>
          )}

          <div className="hidden min-w-0 flex-1 items-center gap-1 lg:flex">
            {desktopNav.map((link) =>
              link.dropdown ? (
                <DesktopDropdown
                  key={link.label}
                  link={link}
                  isOpen={openDropdown === link.label}
                  onToggle={() => setOpenDropdown(openDropdown === link.label ? null : link.label)}
                  onClose={() => setOpenDropdown(null)}
                  pathname={pathname}
                  registerRef={(el) => { dropdownRefs.current[link.label] = el; }}
                />
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isRouteActive(pathname, link.href) ? "page" : undefined}
                  className={`${navItemBase} ${isRouteActive(pathname, link.href) ? navItemActive : navItemIdle}`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-1">
            <button type="button" onClick={() => setSearchOpen(true)} className={iconButtonClass} aria-label="Open search">
              <MagnifyingGlassIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" onClick={toggleTheme} className={iconButtonClass} aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}>
              {isDark ? <SunIcon className="h-5 w-5" aria-hidden="true" /> : <MoonIcon className="h-5 w-5" aria-hidden="true" />}
            </button>

            {loading ? (
              <div className="hidden h-10 w-24 animate-pulse rounded-lg bg-slate-100 sm:block dark:bg-slate-800" aria-hidden="true" />
            ) : user ? (
              <Link href="/profile" className="ml-1 hidden h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 focus-visible:ring-offset-2 sm:flex dark:focus-visible:ring-offset-slate-950" aria-label="Open profile">
                {(user.fullName || user.email || "T").slice(0, 1).toUpperCase()}
              </Link>
            ) : (
              <div className="ml-1 hidden items-center gap-1 sm:flex">
                <Link href="/login"><Button variant="ghost" size="sm">Login</Button></Link>
                <Link href="/register"><Button size="sm">Get Started</Button></Link>
              </div>
            )}

            <button type="button" onClick={() => setMobileMenuOpen((open) => !open)} className={`${iconButtonClass} border border-slate-200 bg-white shadow-sm lg:hidden dark:border-slate-800 dark:bg-slate-900`} aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen} aria-controls="mobile-menu">
              {mobileMenuOpen ? <XMarkIcon className="h-5 w-5" aria-hidden="true" /> : <Bars3Icon className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-menu" ref={mobilePanelRef} className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-slate-200/80 py-4 lg:hidden dark:border-slate-800/80">
            <div className="space-y-4">
              {navGroups.map((group) => (
                <div key={group.label}>
                  <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">{group.label}</p>
                  <div className="grid gap-1">
                    {group.items.map((link) => <MobileLink key={link.href} link={link} pathname={pathname} onNavigate={closeMobileMenu} />)}
                  </div>
                </div>
              ))}
              <div>
                <p className="px-3 pb-1 text-[11px] font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">More</p>
                <div className="grid gap-1">
                  {standaloneLinks.map((link) => <MobileLink key={link.href} link={link} pathname={pathname} onNavigate={closeMobileMenu} />)}
                </div>
              </div>
            </div>
            <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
              {user ? (
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/profile" onClick={closeMobileMenu}><Button variant="outline" className="w-full">Profile</Button></Link>
                  <Button variant="outline" className="w-full" onClick={() => { closeMobileMenu(); handleLogout(); }}>Log out</Button>
                </div>
              ) : !loading ? (
                <div className="grid grid-cols-2 gap-2">
                  <Link href="/login" onClick={closeMobileMenu}><Button variant="outline" className="w-full">Login</Button></Link>
                  <Link href="/register" onClick={closeMobileMenu}><Button className="w-full">Get Started</Button></Link>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </Container>
      {searchOpen && <StudentGlobalSearch isOpen={searchOpen} onClose={() => setSearchOpen(false)} />}
    </nav>
  );
});
