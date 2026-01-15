"use client";

import type { ReactNode } from "react";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getGuardRedirect } from "@/lib/flow";
import { useFlowStore } from "@/lib/useFlowStore";

export default function FlowGuard({ children }: { children: ReactNode }) {
  const state = useFlowStore();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const redirect = getGuardRedirect(state, pathname ?? "/");
    if (redirect && redirect !== pathname) {
      router.replace(redirect);
    }
  }, [state, pathname, router]);

  const redirect = getGuardRedirect(state, pathname ?? "/");
  if (redirect && redirect !== pathname) {
    return null;
  }

  return <>{children}</>;
}
