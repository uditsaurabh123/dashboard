"use client";

import { useState } from "react";

type NavItem = {
  label: string;
  icon: string;
  count?: number;
  active?: boolean;
};

const navItems: NavItem[] = [
  { label: "Organization", icon: "◈" },
  { label: "Departments", icon: "▤" },
  { label: "Tasks", icon: "▣", count: 128 },
  { label: "AI Playbooks", icon: "◆" },
  { label: "Workflows", icon: "⌁" },
  { label: "Training", icon: "▧" },
  { label: "Executive Dashboard", icon: "◉", active: true },
  { label: "Meetings", icon: "▦" },
  { label: "Audit Log", icon: "▥" },
];

export default function Sidebar() {
  const [active, setActive] = useState("Executive Dashboard");

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-line px-4 py-6">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="h-7 w-7 rounded-md bg-verify/15 border border-verify/30 flex items-center justify-center">
          <span className="text-verify text-sm font-display">Y</span>
        </div>
        <span className="font-display font-semibold tracking-tight text-[15px]">WorkYodha</span>
      </div>

      <nav className="flex flex-col gap-0.5">
        {navItems.map((item) => {
          const isActive = active === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActive(item.label)}
              className={`group flex items-center justify-between rounded-lg px-3 py-2 text-[13.5px] transition-colors ${
                isActive
                  ? "bg-verify/10 text-ink border border-verify/25"
                  : "text-muted hover:text-ink hover:bg-white/[0.03] border border-transparent"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className={`text-[13px] ${isActive ? "text-verify" : "text-muted group-hover:text-ink"}`}>
                  {item.icon}
                </span>
                {item.label}
              </span>
              {item.count !== undefined && (
                <span className="text-[11px] text-muted font-mono">{item.count}</span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="mt-auto panel rounded-xl p-3.5">
        <p className="text-[11px] uppercase tracking-wider text-muted mb-1">Connected backend</p>
        <p className="text-[12.5px] font-mono text-ink/80">Django REST · v1</p>
        <div className="mt-2 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-verify animate-pulse" />
          <span className="text-[11px] text-muted">Live</span>
        </div>
      </div>
    </aside>
  );
}
