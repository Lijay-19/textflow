"use client";

import { useState } from "react";

interface Props {
  result: string;
  isLoading: boolean;
  error: string | null;
}

export function OutputArea({ result, isLoading, error }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-semibold text-slate-700">
          Texte transformé
        </label>
        {result && (
          <button
            onClick={handleCopy}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
              copied
                ? "bg-green-100 text-green-700"
                : "bg-slate-100 hover:bg-slate-200 text-slate-600"
            }`}
          >
            {copied ? (
              <>
                <span>✓</span> Copié !
              </>
            ) : (
              <>
                <span>⎘</span> Copier
              </>
            )}
          </button>
        )}
      </div>

      <div className="relative flex-1 min-h-[200px]">
        {isLoading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white rounded-xl border-2 border-dashed border-indigo-200">
            <div className="flex gap-1.5 mb-3">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
            <p className="text-sm text-slate-500">Transformation en cours…</p>
          </div>
        ) : error ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-red-50 rounded-xl border-2 border-red-200 p-6">
            <span className="text-2xl mb-2">⚠️</span>
            <p className="text-sm text-red-700 text-center font-medium">{error}</p>
          </div>
        ) : result ? (
          <div className="h-full">
            <textarea
              readOnly
              value={result}
              className="w-full h-full min-h-[200px] p-4 rounded-xl border-2 border-indigo-200 bg-indigo-50/40 text-slate-800 text-sm leading-relaxed resize-none focus:outline-none focus:border-indigo-400"
            />
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
            <span className="text-3xl mb-2">✨</span>
            <p className="text-sm text-slate-400 text-center">
              Le texte transformé apparaîtra ici
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
