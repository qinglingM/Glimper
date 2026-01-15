"use client";

import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";
import type { Tempo, Tone } from "@/lib/types";

const tones: { key: Tone; label: string; hint: string }[] = [
  { key: "truth", label: "Truth", hint: "Direct clarity" },
  { key: "guidance", label: "Guidance", hint: "Supportive path" },
  { key: "warning", label: "Warning", hint: "Severe signal" }
];

const tempos: { key: Tempo; label: string; hint: string }[] = [
  { key: "act", label: "Act", hint: "Immediate motion" },
  { key: "observe", label: "Observe", hint: "Watch the field" },
  { key: "hold", label: "Hold", hint: "Wait and keep" }
];

export default function IntentionPage() {
  const router = useRouter();
  const state = useFlowStore();

  const updateTone = (tone: Tone) => {
    setFlowState((prev) => ({
      ...prev,
      step: "intention",
      params: { ...prev.params, tone }
    }));
  };

  const updateTempo = (tempo: Tempo) => {
    setFlowState((prev) => ({
      ...prev,
      step: "intention",
      params: { ...prev.params, tempo }
    }));
  };

  const canContinue = Boolean(state.params.tone && state.params.tempo);

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Intention</p>
        <h2 className="text-2xl font-semibold text-slate-900">Set tone and tempo</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div>
            <p className="label">Tone</p>
            <div className="mt-3 grid gap-3">
              {tones.map((tone) => (
                <button
                  key={tone.key}
                  className={`btn ${state.params.tone === tone.key ? "btn-primary" : "btn-ghost"}`}
                  aria-label={`Choose tone ${tone.label}`}
                  onClick={() => updateTone(tone.key)}
                >
                  <span className="flex flex-col items-start gap-1 text-left">
                    <span className="text-base font-semibold">{tone.label}</span>
                    <span className="text-xs uppercase tracking-wide text-slate-400">
                      {tone.hint}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="label">Tempo</p>
            <div className="mt-3 grid gap-3">
              {tempos.map((tempo) => (
                <button
                  key={tempo.key}
                  className={`btn ${state.params.tempo === tempo.key ? "btn-primary" : "btn-ghost"}`}
                  aria-label={`Choose tempo ${tempo.label}`}
                  onClick={() => updateTempo(tempo.key)}
                >
                  <span className="flex flex-col items-start gap-1 text-left">
                    <span className="text-base font-semibold">{tempo.label}</span>
                    <span className="text-xs uppercase tracking-wide text-slate-400">
                      {tempo.hint}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/aura")}>
            Back
          </button>
          <button
            className="btn btn-primary"
            onClick={() => router.push("/offering")}
            disabled={!canContinue}
          >
            Continue
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
