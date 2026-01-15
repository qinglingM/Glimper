"use client";

import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";
import type { Toll } from "@/lib/types";

const tolls: { key: Toll; label: string; hint: string }[] = [
  { key: "time", label: "Time", hint: "Patience and horizon" },
  { key: "bond", label: "Bond", hint: "Relations and ties" }
];

export default function TollPage() {
  const router = useRouter();
  const state = useFlowStore();

  const selectToll = (toll: Toll) => {
    setFlowState((prev) => ({
      ...prev,
      step: "toll",
      params: { ...prev.params, toll }
    }));
    router.push("/aura");
  };

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Toll</p>
        <h2 className="text-2xl font-semibold text-slate-900">Choose the toll</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {tolls.map((toll) => (
            <button
              key={toll.key}
              className={`btn ${state.params.toll === toll.key ? "btn-primary" : "btn-ghost"}`}
              aria-label={`Choose toll ${toll.label}`}
              onClick={() => selectToll(toll.key)}
            >
              <span className="flex flex-col items-start gap-1 text-left">
                <span className="text-base font-semibold">{toll.label}</span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {toll.hint}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/vow")}>
            Back
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
