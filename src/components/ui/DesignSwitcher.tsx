"use client";

import React from "react";
import { Layers } from "lucide-react";
import { useDesign } from "@/context/DesignContext";

export default function DesignSwitcher() {
  const { design, setDesign } = useDesign();

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-1.5 rounded-full bg-navy-dark/95 p-1.5 text-xs text-white shadow-2xl border border-white/15 backdrop-blur-md">
      <span className="hidden sm:flex items-center gap-1.5 pl-2.5 pr-1 text-[11px] font-semibold text-slate-300">
        <Layers className="w-3.5 h-3.5 text-crimson" />
        UI/UX:
      </span>
      <button
        type="button"
        onClick={() => setDesign("v1")}
        className={`px-3 py-1.5 rounded-full font-bold transition-all ${
          design === "v1"
            ? "bg-crimson text-white shadow-sm"
            : "text-slate-300 hover:text-white"
        }`}
      >
        Design V1 (Classic)
      </button>
      <button
        type="button"
        onClick={() => setDesign("v2")}
        className={`px-3 py-1.5 rounded-full font-bold transition-all ${
          design === "v2"
            ? "bg-crimson text-white shadow-sm"
            : "text-slate-300 hover:text-white"
        }`}
      >
        Design V2 (Executive)
      </button>
    </div>
  );
}
