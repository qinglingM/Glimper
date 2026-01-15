"use client";

import FlowGuard from "@/components/FlowGuard";

export default function AboutPage() {
  return (
    <FlowGuard>
      <section className="card">
        <p className="label">About</p>
        <h2 className="text-2xl font-semibold text-slate-900">Prototype notes</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <p>Input = Resource + PlayRules. Output = TapeID.</p>
          <p>Seed is generated once during the matrix step.</p>
          <p>Result is written once at the result step and replayed from tape.</p>
          <p>History and share views are read-only.</p>
        </div>
      </section>
    </FlowGuard>
  );
}
