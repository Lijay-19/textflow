"use client";

interface Props {
  translateToEnglish: boolean;
  onTranslateChange: (value: boolean) => void;
}

export function OptionsPanel({ translateToEnglish, onTranslateChange }: Props) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-3">
        Options
      </label>
      <div className="flex flex-wrap gap-3">
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <div className="relative">
            <input
              type="checkbox"
              checked={translateToEnglish}
              onChange={(e) => onTranslateChange(e.target.checked)}
              className="sr-only"
            />
            <div
              className={`w-10 h-6 rounded-full transition-colors duration-200 ${
                translateToEnglish ? "bg-indigo-500" : "bg-slate-300"
              }`}
            />
            <div
              className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                translateToEnglish ? "translate-x-5" : "translate-x-1"
              }`}
            />
          </div>
          <div>
            <span className="text-sm font-medium text-slate-700 flex items-center gap-1.5">
              🇬🇧 Traduire en anglais
            </span>
            <span className="text-xs text-slate-400">
              Le texte final sera en anglais
            </span>
          </div>
        </label>
      </div>
    </div>
  );
}
