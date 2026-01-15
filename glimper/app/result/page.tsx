"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import FlowGuard from "@/components/FlowGuard";
import { setFlowState } from "@/lib/flow";
import { getRecord } from "@/lib/records";
import { readSettings } from "@/lib/settings";
import { createTapeRecord } from "@/lib/tape";
import { useFlowStore } from "@/lib/useFlowStore";
import type { ResultPayload } from "@/lib/types";

const revealSteps = ["seed", "time", "advice", "taboo"] as const;

export default function ResultPage() {
  const router = useRouter();
  const state = useFlowStore();
  const [revealIndex, setRevealIndex] = useState(0);

  useEffect(() => {
    if (!state.resultGenerated) {
      const created = createTapeRecord(state);
      if (created) {
        setFlowState((prev) => ({
          ...prev,
          resultGenerated: true,
          tapeId: created.tapeId
        }));
      }
    }
  }, [state]);

  useEffect(() => {
    const settings = readSettings();
    if (!settings.motion) {
      setRevealIndex(revealSteps.length);
      return;
    }
    const timer = setInterval(() => {
      setRevealIndex((index) => (index + 1 > revealSteps.length ? index : index + 1));
    }, 650);
    return () => clearInterval(timer);
  }, []);

  const record = state.tapeId ? getRecord(state.tapeId) : null;
  const payload: ResultPayload | null = record?.resultPayload ?? null;

  const timeBlocks = useMemo(() => {
    if (!payload) {
      return [];
    }
    const { past, present, future, readingOrder } = payload;
    if (readingOrder === "present-past-future") {
      return [
        { label: "Present", value: present.text },
        { label: "Past", value: past.text },
        { label: "Future", value: future.text }
      ];
    }
    return [
      { label: "Past", value: past.text },
      { label: "Present", value: present.text },
      { label: "Future", value: future.text }
    ];
  }, [payload]);

  if (!payload) {
    return (
      <FlowGuard>
        <section className="card">
          <p className="label">Result</p>
          <h2 className="text-2xl font-semibold text-slate-900">No record found</h2>
          <p className="mt-2 text-sm text-slate-600">
            The ritual has not been sealed yet.
          </p>
          <button className="btn btn-primary mt-6" onClick={() => router.push("/gate")}>
            Return to Gate
          </button>
        </section>
      </FlowGuard>
    );
  }

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Result</p>
        <h2 className="text-2xl font-semibold text-slate-900">Oracle sealed</h2>
        <p className="mt-2 text-sm text-slate-500">
          Tape ID: <span className="font-mono">{record?.tapeId}</span>
        </p>

        <div className="mt-6 space-y-6">
          {revealIndex > 0 && (
            <div>
              <p className="label">Seed</p>
              <p className="mt-2 text-lg text-slate-800">{payload.seedSentence.text}</p>
            </div>
          )}
          {revealIndex > 1 && (
            <div>
              <p className="label">Time</p>
              <div className="mt-3 grid gap-3">
                {timeBlocks.map((block) => (
                  <div key={block.label} className="rounded-2xl border border-slate-200 p-4">
                    <p className="text-xs uppercase tracking-wide text-slate-400">{block.label}</p>
                    <p className="mt-2 text-sm text-slate-700">{block.value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          {revealIndex > 2 && (
            <div>
              <p className="label">Advice</p>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                {payload.advice.map((item) => (
                  <li key={item.id} className="rounded-2xl border border-slate-200 p-3">
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {revealIndex > 3 && (
            <div>
              <p className="label">Taboo</p>
              <p className="mt-2 text-sm text-slate-700">{payload.taboo.text}</p>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button className="btn btn-ghost" onClick={() => router.push("/my-tapes")}>
            View Tapes
          </button>
          {record?.tapeId && (
            <button
              className="btn btn-primary"
              onClick={() => router.push(`/share/${record.tapeId}`)}
            >
              Share
            </button>
          )}
        </div>
      </section>
    </FlowGuard>
  );
}
