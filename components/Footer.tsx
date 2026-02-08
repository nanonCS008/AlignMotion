"use client";

import { ShieldAlert } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04] mt-12 mb-20 lg:mb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
          <ShieldAlert className="w-4 h-4 text-amber-400/60 shrink-0 mt-0.5 sm:mt-0" />
          <p className="text-xs text-slate-500 font-body leading-relaxed">
            General movement guidance only. Stop if sharp pain, dizziness, or
            numbness and consult a qualified professional.
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/[0.03] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-[10px] text-slate-600 font-body">
            Align Motion &mdash; Guided Movement Experience
          </p>
          <p className="text-[10px] text-slate-600 font-body">
            Built for demonstration purposes
          </p>
        </div>
      </div>
    </footer>
  );
}
