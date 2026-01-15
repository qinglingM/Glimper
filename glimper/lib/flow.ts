import { readStorage, writeStorage } from "./storage";
import { getRecord } from "./records";
import type { FlowState, Step } from "./types";

const FLOW_KEY = "glimper.flow";

const defaultFlowState: FlowState = {
  step: "gate",
  params: {},
  selection: {},
  resultGenerated: false
};

type Listener = () => void;
const listeners = new Set<Listener>();
let currentState: FlowState = readStorage(FLOW_KEY, defaultFlowState);

const emit = () => {
  listeners.forEach((listener) => listener());
};

export const getFlowState = (): FlowState => {
  return currentState;
};

export const setFlowState = (updater: (prev: FlowState) => FlowState) => {
  const next = updater(currentState);
  currentState = next;
  writeStorage(FLOW_KEY, next);
  emit();
};

export const resetFlowForTheme = () => {
  setFlowState(() => ({
    step: "theme",
    params: {},
    selection: {},
    resultGenerated: false,
    tapeId: undefined
  }));
};

export const subscribeFlow = (listener: Listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

export const isStepComplete = (state: FlowState, step: Step) => {
  const { params, selection } = state;
  switch (step) {
    case "question":
      return Boolean(params.themeKey);
    case "vow":
      return Boolean(params.questionDone);
    case "toll":
      return Boolean(params.vow);
    case "aura":
      return Boolean(params.toll);
    case "intention":
      return Boolean(params.aura);
    case "offering":
      return Boolean(params.tone && params.tempo);
    case "alignment":
      return Boolean(params.offering);
    case "matrix":
      return Boolean(params.alignmentDone);
    case "interpretation":
      return Boolean(selection.userPick !== undefined && selection.autoPicks?.length === 2);
    case "result":
      return Boolean(params.readingOrder && params.focus);
    default:
      return true;
  }
};

export const getGuardRedirect = (state: FlowState, path: string) => {
  if (path.startsWith("/gate")) {
    return null;
  }
  if (path.startsWith("/theme")) {
    return null;
  }
  if (path.startsWith("/question") && !isStepComplete(state, "question")) {
    return "/theme";
  }
  if (path.startsWith("/vow") && !isStepComplete(state, "vow")) {
    return "/question";
  }
  if (path.startsWith("/toll") && !isStepComplete(state, "toll")) {
    return "/vow";
  }
  if (path.startsWith("/aura") && !isStepComplete(state, "aura")) {
    return "/toll";
  }
  if (path.startsWith("/intention") && !isStepComplete(state, "intention")) {
    return "/aura";
  }
  if (path.startsWith("/offering") && !isStepComplete(state, "offering")) {
    return "/intention";
  }
  if (path.startsWith("/alignment") && !isStepComplete(state, "alignment")) {
    return "/offering";
  }
  if (path.startsWith("/matrix") && !isStepComplete(state, "matrix")) {
    return "/alignment";
  }
  if (path.startsWith("/interpretation") && !isStepComplete(state, "interpretation")) {
    return "/matrix";
  }
  if (path.startsWith("/result") && !isStepComplete(state, "result")) {
    return "/interpretation";
  }
  if (path.startsWith("/share/")) {
    const tapeId = path.replace("/share/", "");
    if (!getRecord(tapeId)) {
      return "/my-tapes";
    }
  }
  return null;
};

