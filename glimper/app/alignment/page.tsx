"use client";

import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";

export default function AlignmentPage() {
  const router = useRouter();
  const state = useFlowStore();

  const toggleAlignment = () => {
    setFlowState((prev) => ({
      ...prev,
      step: "alignment",
      params: { ...prev.params, alignmentDone: !prev.params.alignmentDone }
    }));
  };

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Alignment</p>
        <h2 className="text-2xl font-semibold text-slate-900">Confirm alignment</h2>
        <label className="mt-4 flex items-center gap-3 text-sm text-slate-700">
          <input
            type="checkbox"
            className="h-5 w-5 rounded border-slate-300"
            checked={Boolean(state.params.alignmentDone)}
            aria-label="Alignment done"
            onChange={toggleAlignment}
          />
          I align with the chosen path and will continue.
        </label>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/offering")}>
            Back
          </button>
          <button
            className="btn btn-primary"
            onClick={() => router.push("/matrix")}
            disabled={!state.params.alignmentDone}
          >
            Continue
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
