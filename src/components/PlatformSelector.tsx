"use client";

import { Platform } from "@/lib/prompts";

interface PlatformOption {
  value: Platform;
  label: string;
  emoji: string;
  description: string;
  color: string;
  activeColor: string;
}

const platforms: PlatformOption[] = [
  {
    value: "whatsapp",
    label: "WhatsApp",
    emoji: "💬",
    description: "Message court",
    color: "border-slate-200 hover:border-emerald-400 hover:bg-emerald-50",
    activeColor: "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-200",
  },
  {
    value: "email",
    label: "Email",
    emoji: "📧",
    description: "Mail complet",
    color: "border-slate-200 hover:border-sky-400 hover:bg-sky-50",
    activeColor: "border-sky-500 bg-sky-50 ring-2 ring-sky-200",
  },
  {
    value: "instagram",
    label: "Instagram",
    emoji: "📸",
    description: "DM ou caption",
    color: "border-slate-200 hover:border-pink-400 hover:bg-pink-50",
    activeColor: "border-pink-500 bg-pink-50 ring-2 ring-pink-200",
  },
];

interface Props {
  value: Platform;
  onChange: (platform: Platform) => void;
}

export function PlatformSelector({ value, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-3">
        Format / Plateforme
      </label>
      <div className="grid grid-cols-3 gap-3">
        {platforms.map((plat) => (
          <button
            key={plat.value}
            onClick={() => onChange(plat.value)}
            className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer text-center ${
              value === plat.value ? plat.activeColor : plat.color
            }`}
          >
            <span className="text-2xl mb-1">{plat.emoji}</span>
            <span className="text-sm font-semibold text-slate-800">
              {plat.label}
            </span>
            <span className="text-xs text-slate-500 mt-0.5 leading-tight">
              {plat.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
