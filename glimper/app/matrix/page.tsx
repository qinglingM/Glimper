"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { seededRandom } from "@/lib/random";
import { createSeed } from "@/lib/seed";
import { useFlowStore } from "@/lib/useFlowStore";

const slots = Array.from({ length: 9 }, (_, index) => index);

export default function MatrixPage() {
  const router = useRouter();
  const state = useFlowStore();
  const [pick, setPick] = useState<number | null>(state.selection.userPick ?? null);

  useEffect(() => {
    if (!state.selection.seed) {
      const seed = createSeed();
      setFlowState((prev) => ({
        ...prev,
        step: "matrix",
        selection: { ...prev.selection, seed }
      }));
    }
  }, [state.selection.seed]);

  const autoPicks = useMemo(() => {
    if (!state.selection.seed || pick === null) {
      return [];
    }
    const remaining = slots.filter((slot) => slot !== pick);
    const random = seededRandom(state.selection.seed + 7);
    const shuffled = [...remaining].sort(() => random() - 0.5);
    return shuffled.slice(0, 2);
  }, [state.selection.seed, pick]);

  const confirm = () => {
    if (pick === null) {
      return;
    }
    setFlowState((prev) => ({
      ...prev,
      step: "matrix",
      selection: {
        ...prev.selection,
        userPick: pick,
        autoPicks
      }
    }));
    router.push("/interpretation");
  };

  const locked = state.selection.userPick !== undefined;

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Matrix</p>
        <h2 className="text-2xl font-semibold text-slate-900">Pick one rune</h2>
        <p className="mt-2 text-sm text-slate-600">
          Seed is locked on entry. The system will pick two more positions.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3">
          {slots.map((slot) => {
            const isSelected = (locked ? state.selection.userPick : pick) === slot;
            const isAuto = locked && state.selection.autoPicks?.includes(slot);
            return (
              <button
                key={slot}
                className={`flex min-h-16 items-center justify-center rounded-2xl border text-sm font-semibold uppercase tracking-wide ${
                  isSelected
                    ? "border-slate-900 bg-slate-900 text-white"
                    : isAuto
                    ? "border-slate-300 bg-slate-200 text-slate-600"
                    : "border-slate-200 bg-white/70 text-slate-700 hover:border-slate-400"
                }`}
                aria-label={`Rune slot ${slot + 1}`}
                disabled={locked}
                onClick={() => setPick(slot)}
              >
                {isAuto ? "Auto" : slot + 1}
              </button>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/alignment")}>
            Back
          </button>
          <button className="btn btn-primary" onClick={confirm} disabled={pick === null || locked}>
            Continue
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
