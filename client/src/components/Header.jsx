"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Library, Menu, X, User, LogOut } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 🔐 TEMP AUTH STATE (later Redux/API se aayega)
  const isLoggedIn = false; // true / false
  const role = "student"; // "superadmin" | "admin" | "student"

  const pathname = usePathname();

  // 🔥 FIX 1: Route change par mobile menu band
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const dashboardRoute =
    role === "superadmin"
      ? "/super-admin/dashboard"
      : role === "admin"
      ? "/admin/dashboard"
      : "/student/dashboard";

  const navItems = [
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Solutions", href: "/#solutions" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-6 md:px-12">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white transition-transform group-hover:scale-105">
            <Library size={20} strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight text-emerald-950 group-hover:text-emerald-700">
            Study Lib
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-emerald-600 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          {/* Auth Section */}
          {!isLoggedIn ? (
            <>
              <Link
                href="/login"
                className="hidden md:block text-sm font-semibold text-slate-600 hover:text-emerald-600"
              >
                Log in
              </Link>

              <Link
                href="/register"
                className="hidden md:inline-flex items-center justify-center rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 active:scale-95"
              >
                Start Free Trial
              </Link>
            </>
          ) : (
            <div className="hidden md:flex items-center gap-4">
              <Link
                href={dashboardRoute}
                className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-600"
              >
                <User size={16} />
                Dashboard
              </Link>

              <button className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600">
                <LogOut size={16} />
                Logout
              </button>
            </div>
          )}

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-slate-600 hover:text-emerald-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 shadow-xl p-4 space-y-4">
          
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block text-base font-medium text-slate-600 hover:text-emerald-600"
            >
              {item.label}
            </Link>
          ))}

          {!isLoggedIn ? (
            <>
              <Link
                href="/login"
                className="block text-center text-sm font-semibold text-slate-600"
              >
                Log in
              </Link>

              <Link
                href="/register"
                className="block text-center rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Start Free Trial
              </Link>
            </>
          ) : (
            <>
              <Link
                href={dashboardRoute}
                className="block text-center text-sm font-semibold text-slate-600"
              >
                Dashboard
              </Link>

              <button className="w-full text-center text-sm text-red-500">
                Logout
              </button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
