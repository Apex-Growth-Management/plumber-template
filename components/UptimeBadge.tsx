"use client";

export default function UptimeBadge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
      <span className="badge-dot w-2 h-2 rounded-full bg-emerald-400" />
      <span className="text-xs text-white/50">All systems operational</span>
    </div>
  );
}
