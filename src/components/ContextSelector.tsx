"use client";

import { Context } from "@/lib/prompts";

interface ContextOption {
  value: Context;
  label: string;
  emoji: string;
  description: string;
  color: string;
  activeColor: string;
}

const contexts: ContextOption[] = [
  {
    value: "professionnel",
    label: "Professionnel",
    emoji: "💼",
    description: "Clients, collègues, entreprise",
    color: "border-slate-200 hover:border-blue-400 hover:bg-blue-50",
    activeColor: "border-blue-500 bg-blue-50 ring-2 ring-blue-200",
  },
  {
    value: "basket",
    label: "Basket",
    emoji: "🏀",
    description: "Coachs, équipe, terrain",
    color: "border-slate-200 hover:border-orange-400 hover:bg-orange-50",
    activeColor: "border-orange-500 bg-orange-50 ring-2 ring-orange-200",
  },
  {
    value: "amis",
    label: "Amis",
    emoji: "👥",
    description: "Potes, discussions perso",
    color: "border-slate-200 hover:border-green-400 hover:bg-green-50",
    activeColor: "border-green-500 bg-green-50 ring-2 ring-green-200",
  },
];

interface Props {
  value: Context;
  onChange: (context: Context) => void;
}

export function ContextSelector({ value, onChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-3">
        Contexte
      </label>
      <div className="grid grid-cols-3 gap-3">
        {contexts.map((ctx) => (
          <button
            key={ctx.value}
            onClick={() => onChange(ctx.value)}
            className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer text-center ${
              value === ctx.value ? ctx.activeColor : ctx.color
            }`}
          >
            <span className="text-2xl mb-1">{ctx.emoji}</span>
            <span className="text-sm font-semibold text-slate-800">
              {ctx.label}
            </span>
            <span className="text-xs text-slate-500 mt-0.5 leading-tight">
              {ctx.description}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
