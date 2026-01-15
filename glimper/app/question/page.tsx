"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";

export default function QuestionPage() {
  const router = useRouter();
  const state = useFlowStore();
  const [text, setText] = useState(state.params.questionText ?? "");

  const handleContinue = () => {
    setFlowState((prev) => ({
      ...prev,
      step: "question",
      params: { ...prev.params, questionText: text, questionDone: true }
    }));
    router.push("/vow");
  };

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Question</p>
        <h2 className="text-2xl font-semibold text-slate-900">
          Speak the question (optional)
        </h2>
        <textarea
          className="mt-4 w-full rounded-2xl border border-slate-200 bg-white/70 p-4 text-sm outline-none focus:border-slate-400"
          rows={4}
          value={text}
          aria-label="Question text"
          onChange={(event) => setText(event.target.value)}
          placeholder="Leave blank if the question is wordless."
        />
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/theme")}>
            Back
          </button>
          <button className="btn btn-primary" onClick={handleContinue}>
            Continue
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
