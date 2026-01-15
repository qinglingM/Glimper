"use client";

import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";
import type { Aura } from "@/lib/types";

const auras: { key: Aura; label: string; hint: string }[] = [
  { key: "clear", label: "Clear", hint: "Sharp and bright" },
  { key: "mist", label: "Mist", hint: "Dreamed and layered" },
  { key: "glow", label: "Glow", hint: "Warm and hopeful" }
];

export default function AuraPage() {
  const router = useRouter();
  const state = useFlowStore();

  const selectAura = (aura: Aura) => {
    setFlowState((prev) => ({
      ...prev,
      step: "aura",
      params: { ...prev.params, aura }
    }));
    router.push("/intention");
  };

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Aura</p>
        <h2 className="text-2xl font-semibold text-slate-900">Set the aura</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {auras.map((aura) => (
            <button
              key={aura.key}
              className={`btn ${state.params.aura === aura.key ? "btn-primary" : "btn-ghost"}`}
              aria-label={`Choose aura ${aura.label}`}
              onClick={() => selectAura(aura.key)}
            >
              <span className="flex flex-col items-start gap-1 text-left">
                <span className="text-base font-semibold">{aura.label}</span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {aura.hint}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/toll")}>
            Back
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
