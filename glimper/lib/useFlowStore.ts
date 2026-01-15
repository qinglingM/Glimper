"use client";

import { useSyncExternalStore } from "react";
import { getFlowState, subscribeFlow } from "./flow";

export const useFlowStore = () => {
  return useSyncExternalStore(subscribeFlow, getFlowState, getFlowState);
};
