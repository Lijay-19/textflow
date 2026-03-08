"use client";

import { useState } from "react";
import { ContextSelector } from "@/components/ContextSelector";
import { PlatformSelector } from "@/components/PlatformSelector";
import { OptionsPanel } from "@/components/OptionsPanel";
import { OutputArea } from "@/components/OutputArea";
import { Context, Platform } from "@/lib/prompts";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [context, setContext] = useState<Context>("professionnel");
  const [platform, setPlatform] = useState<Platform>("whatsapp");
  const [translateToEnglish, setTranslateToEnglish] = useState(false);
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const contextLabels: Record<Context, string> = {
    professionnel: "💼 Professionnel",
    basket: "🏀 Basket",
    amis: "👥 Amis",
  };

  const platformLabels: Record<Platform, string> = {
    whatsapp: "💬 WhatsApp",
    email: "📧 Email",
    instagram: "📸 Instagram",
  };

  const handleTransform = async () => {
    if (!inputText.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult("");

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: inputText,
          context,
          platform,
          translateToEnglish,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Une erreur est survenue");
      } else {
        setResult(data.result);
      }
    } catch {
      setError("Impossible de contacter le serveur. Vérifie ta connexion.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      handleTransform();
    }
  };

  const charCount = inputText.length;
  const isReady = inputText.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-200/60 bg-white/70 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
              TF
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-tight">
                TextFlow
              </h1>
              <p className="text-xs text-slate-400 leading-tight">
                Reformulateur contextuel
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-100 px-3 py-1.5 rounded-full">
            <span>{contextLabels[context]}</span>
            <span className="text-slate-300">→</span>
            <span>{platformLabels[platform]}</span>
            {translateToEnglish && (
              <>
                <span className="text-slate-300">→</span>
                <span>🇬🇧 EN</span>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Left panel — Settings */}
          <div className="space-y-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <ContextSelector value={context} onChange={setContext} />
            <div className="h-px bg-slate-100" />
            <PlatformSelector value={platform} onChange={setPlatform} />
            <div className="h-px bg-slate-100" />
            <OptionsPanel
              translateToEnglish={translateToEnglish}
              onTranslateChange={setTranslateToEnglish}
            />
          </div>

          {/* Right panel — Input */}
          <div className="flex flex-col bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold text-slate-700">
                Ton texte brut
              </label>
              <span
                className={`text-xs ${charCount > 0 ? "text-slate-400" : "text-slate-300"}`}
              >
                {charCount} caractère{charCount > 1 ? "s" : ""}
              </span>
            </div>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Écris ton texte ici sans te soucier de l'orthographe ou du style… TextFlow s'occupe du reste !"
              className="flex-1 min-h-[220px] p-4 rounded-xl border-2 border-slate-200 focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 text-slate-800 text-sm leading-relaxed resize-none placeholder:text-slate-300 transition-colors duration-200"
            />
            <button
              onClick={handleTransform}
              disabled={!isReady || isLoading}
              className={`mt-4 w-full py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
                isReady && !isLoading
                  ? "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5"
                  : "bg-slate-100 text-slate-400 cursor-not-allowed"
              }`}
            >
              {isLoading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Transformation…
                </>
              ) : (
                <>
                  ✨ Transformer
                  <span className="ml-1 text-xs opacity-60 font-normal hidden sm:inline">
                    ⌘↵
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Output */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm min-h-[200px]">
          <OutputArea result={result} isLoading={isLoading} error={error} />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-4 text-center">
        <p className="text-xs text-slate-400">
          Propulsé par Claude · Tes textes ne sont pas stockés
        </p>
      </footer>
    </div>
  );
}
