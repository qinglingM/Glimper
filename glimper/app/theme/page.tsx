"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { resetFlowForTheme, setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";
import type { ThemeKey } from "@/lib/types";

const themes: { key: ThemeKey; label: string; hint: string }[] = [
  { key: "love", label: "Love", hint: "Bond and warmth" },
  { key: "work", label: "Work", hint: "Craft and momentum" },
  { key: "destiny", label: "Destiny", hint: "Path and turning" },
  { key: "protection", label: "Protection", hint: "Boundaries and safety" }
];

export default function ThemePage() {
  const router = useRouter();
  const state = useFlowStore();

  useEffect(() => {
    resetFlowForTheme();
  }, []);

  const selectTheme = (themeKey: ThemeKey) => {
    setFlowState((prev) => ({
      ...prev,
      step: "theme",
      params: { ...prev.params, themeKey },
      selection: prev.selection,
      resultGenerated: false,
      tapeId: undefined
    }));
    router.push("/question");
  };

  return (
    <section className="card">
      <p className="label">Theme</p>
      <h2 className="text-2xl font-semibold text-slate-900">Choose a theme</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {themes.map((theme) => (
          <button
            key={theme.key}
            className={`btn ${state.params.themeKey === theme.key ? "btn-primary" : "btn-ghost"}`}
            aria-label={`Select ${theme.label}`}
            onClick={() => selectTheme(theme.key)}
          >
            <span className="flex flex-col items-start gap-1 text-left">
              <span className="text-base font-semibold">{theme.label}</span>
              <span className="text-xs uppercase tracking-wide text-slate-400">
                {theme.hint}
              </span>
            </span>
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-slate-500">
        Entering this step clears any previous ritual.
      </p>
    </section>
  );
}
