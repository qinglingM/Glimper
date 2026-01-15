"use client";

import { useEffect, useState } from "react";
import FlowGuard from "@/components/FlowGuard";
import { readRecords } from "@/lib/records";
import type { TapeRecord } from "@/lib/types";

export default function MyTapesPage() {
  const [records, setRecords] = useState<TapeRecord[]>([]);

  useEffect(() => {
    const data = readRecords();
    setRecords(Object.values(data).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }, []);

  return (
    <FlowGuard>
      <section className="card">
        <p className="label">Library</p>
        <h2 className="text-2xl font-semibold text-slate-900">My tapes</h2>
        {records.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">No tapes sealed yet.</p>
        ) : (
          <div className="mt-6 grid gap-4">
            {records.map((record) => (
              <a
                key={record.tapeId}
                href={`/share/${record.tapeId}`}
                className="rounded-2xl border border-slate-200 bg-white/60 p-4 transition hover:border-slate-400"
              >
                <p className="text-xs uppercase tracking-wide text-slate-400">
                  {record.createdAt.split("T")[0]}
                </p>
                <p className="mt-2 text-sm text-slate-700">
                  {record.resultPayload.seedSentence.text}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  Tape ID: <span className="font-mono">{record.tapeId}</span>
                </p>
              </a>
            ))}
          </div>
        )}
      </section>
    </FlowGuard>
  );
}
