"use client";

import FlowGuard from "@/components/FlowGuard";
import { getRecord } from "@/lib/records";
import type { ResultPayload } from "@/lib/types";

export default function SharePage({ params }: { params: { tapeId: string } }) {
  const record = getRecord(params.tapeId);
  const payload: ResultPayload | null = record?.resultPayload ?? null;

  if (!payload) {
    return (
      <FlowGuard>
        <section className="card">
          <p className="label">Share</p>
          <h2 className="text-2xl font-semibold text-slate-900">Tape not found</h2>
          <p className="mt-3 text-sm text-slate-600">
            This tape ID does not exist in local storage.
          </p>
        </section>
      </FlowGuard>
    );
  }

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Share</p>
        <h2 className="text-2xl font-semibold text-slate-900">Oracle replay</h2>
        <p className="mt-2 text-sm text-slate-500">
          Tape ID: <span className="font-mono">{record?.tapeId}</span>
        </p>
        <div className="mt-6 space-y-4">
          <div>
            <p className="label">Seed</p>
            <p className="mt-2 text-sm text-slate-700">{payload.seedSentence.text}</p>
          </div>
          <div>
            <p className="label">Past</p>
            <p className="mt-2 text-sm text-slate-700">{payload.past.text}</p>
          </div>
          <div>
            <p className="label">Present</p>
            <p className="mt-2 text-sm text-slate-700">{payload.present.text}</p>
          </div>
          <div>
            <p className="label">Future</p>
            <p className="mt-2 text-sm text-slate-700">{payload.future.text}</p>
          </div>
          <div>
            <p className="label">Advice</p>
            <ul className="mt-2 space-y-2 text-sm text-slate-700">
              {payload.advice.map((item) => (
                <li key={item.id} className="rounded-2xl border border-slate-200 p-3">
                  {item.text}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label">Taboo</p>
            <p className="mt-2 text-sm text-slate-700">{payload.taboo.text}</p>
          </div>
        </div>
      </section>
    </FlowGuard>
  );
}
