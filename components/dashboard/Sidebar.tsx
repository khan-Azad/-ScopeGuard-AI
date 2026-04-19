"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  ScanSearch,
  History,
  Settings,
} from "lucide-react";
import { LogoMark, LogoText } from "@/components/landing/Logo";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/contracts", label: "Contracts", icon: FileText },
  { href: "/dashboard/check", label: "Scope check", icon: ScanSearch },
  { href: "/dashboard/history", label: "History", icon: History },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-brand-primary/80 p-4 backdrop-blur lg:block">
      <Link href="/dashboard" className="mb-8 flex items-center gap-2 px-2">
        <LogoMark className="h-8 w-8" />
        <LogoText className="text-base" />
      </Link>
      <nav className="space-y-1">
        {links.map((l) => {
          const active =
            pathname === l.href ||
            (l.href !== "/dashboard" && pathname.startsWith(l.href));
          return (
            <Link
              key={l.href}
              href={l.href}
              className={`flex items-center gap-3 rounded-button px-3 py-2 text-sm font-semibold transition ${
                active
                  ? "bg-white/10 text-brand-text"
                  : "text-brand-muted hover:bg-white/5 hover:text-brand-text"
              }`}
            >
              <l.icon className="h-4 w-4" />
              {l.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
