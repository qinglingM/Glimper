"use client";

import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";
import type { Offering } from "@/lib/types";

const offerings: { key: Offering; label: string; hint: string }[] = [
  { key: "jade", label: "Jade", hint: "Clear edge" },
  { key: "bone", label: "Bone", hint: "Severe boundary" },
  { key: "feather", label: "Feather", hint: "Light action" },
  { key: "seed", label: "Seed", hint: "Patient hope" }
];

export default function OfferingPage() {
  const router = useRouter();
  const state = useFlowStore();

  const selectOffering = (offering: Offering) => {
    setFlowState((prev) => ({
      ...prev,
      step: "offering",
      params: { ...prev.params, offering }
    }));
    router.push("/alignment");
  };

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Offering</p>
        <h2 className="text-2xl font-semibold text-slate-900">Choose the offering</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {offerings.map((offering) => (
            <button
              key={offering.key}
              className={`btn ${state.params.offering === offering.key ? "btn-primary" : "btn-ghost"}`}
              aria-label={`Choose offering ${offering.label}`}
              onClick={() => selectOffering(offering.key)}
            >
              <span className="flex flex-col items-start gap-1 text-left">
                <span className="text-base font-semibold">{offering.label}</span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {offering.hint}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/intention")}>
            Back
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
