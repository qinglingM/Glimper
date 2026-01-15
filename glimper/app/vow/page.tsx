"use client";

import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";
import type { Vow } from "@/lib/types";

const vows: { key: Vow; label: string; hint: string }[] = [
  { key: "truth", label: "Truth", hint: "Clarity and resolve" },
  { key: "guidance", label: "Guidance", hint: "Support and direction" },
  { key: "cut", label: "Cut", hint: "Sever and decide" }
];

export default function VowPage() {
  const router = useRouter();
  const state = useFlowStore();

  const selectVow = (vow: Vow) => {
    setFlowState((prev) => ({
      ...prev,
      step: "vow",
      params: { ...prev.params, vow }
    }));
    router.push("/toll");
  };

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Vow</p>
        <h2 className="text-2xl font-semibold text-slate-900">Set the vow</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {vows.map((vow) => (
            <button
              key={vow.key}
              className={`btn ${state.params.vow === vow.key ? "btn-primary" : "btn-ghost"}`}
              aria-label={`Choose vow ${vow.label}`}
              onClick={() => selectVow(vow.key)}
            >
              <span className="flex flex-col items-start gap-1 text-left">
                <span className="text-base font-semibold">{vow.label}</span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {vow.hint}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/question")}>
            Back
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
