"use client";

import { useRouter } from "next/navigation";
import { resetFlowForTheme } from "@/lib/flow";

export default function GatePage() {
  const router = useRouter();

  const start = () => {
    resetFlowForTheme();
    router.push("/theme");
  };

  return (
    <section className="card">
      <p className="label">Gate</p>
      <h2 className="text-3xl font-semibold text-slate-900">Enter the ritual</h2>
      <p className="mt-3 text-slate-600">
        Walk the steps, lock the seed, and keep the oracle unchanged on replay.
      </p>
      <button
        className="btn btn-primary mt-6"
        aria-label="Start ritual"
        onClick={start}
      >
        Begin
      </button>
    </section>
  );
}
