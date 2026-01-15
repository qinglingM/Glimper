"use client";

import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";
import type { Focus, ReadingOrder } from "@/lib/types";

const orders: { key: ReadingOrder; label: string; hint: string }[] = [
  { key: "past-present-future", label: "Past / Present / Future", hint: "Traditional arc" },
  { key: "present-past-future", label: "Present / Past / Future", hint: "Center the now" }
];

const focuses: { key: Focus; label: string; hint: string }[] = [
  { key: "self", label: "Self", hint: "Inner line" },
  { key: "others", label: "Others", hint: "Outer ties" }
];

export default function InterpretationPage() {
  const router = useRouter();
  const state = useFlowStore();

  const setOrder = (readingOrder: ReadingOrder) => {
    setFlowState((prev) => ({
      ...prev,
      step: "interpretation",
      params: { ...prev.params, readingOrder }
    }));
  };

  const setFocus = (focus: Focus) => {
    setFlowState((prev) => ({
      ...prev,
      step: "interpretation",
      params: { ...prev.params, focus }
    }));
  };

  const canContinue = Boolean(state.params.readingOrder && state.params.focus);

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Interpretation</p>
        <h2 className="text-2xl font-semibold text-slate-900">Set reading order</h2>
        <div className="mt-4 grid gap-3">
          {orders.map((order) => (
            <button
              key={order.key}
              className={`btn ${state.params.readingOrder === order.key ? "btn-primary" : "btn-ghost"}`}
              aria-label={`Choose order ${order.label}`}
              onClick={() => setOrder(order.key)}
            >
              <span className="flex flex-col items-start gap-1 text-left">
                <span className="text-base font-semibold">{order.label}</span>
                <span className="text-xs uppercase tracking-wide text-slate-400">
                  {order.hint}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="mt-6">
          <p className="label">Focus</p>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {focuses.map((focus) => (
              <button
                key={focus.key}
                className={`btn ${state.params.focus === focus.key ? "btn-primary" : "btn-ghost"}`}
                aria-label={`Choose focus ${focus.label}`}
                onClick={() => setFocus(focus.key)}
              >
                <span className="flex flex-col items-start gap-1 text-left">
                  <span className="text-base font-semibold">{focus.label}</span>
                  <span className="text-xs uppercase tracking-wide text-slate-400">
                    {focus.hint}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/matrix")}>
            Back
          </button>
          <button
            className="btn btn-primary"
            onClick={() => router.push("/result")}
            disabled={!canContinue}
          >
            Continue
          </button>
        </div>
      </section>
    </FlowGuard>
  );
}
