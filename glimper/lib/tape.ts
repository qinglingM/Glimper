import type { FlowState, TapeRecord } from "./types";
import { generateResult } from "./generator";
import { writeRecord } from "./records";

export const makeTapeId = () => {
  const stamp = Date.now().toString(36);
  const rand = Math.random().toString(36).slice(2, 8);
  return `tape_${stamp}_${rand}`;
};

export const createTapeRecord = (state: FlowState) => {
  if (!state.params.themeKey || !state.selection.seed) {
    return null;
  }
  if (!state.params.readingOrder || !state.params.focus) {
    return null;
  }
  const tapeId = state.tapeId ?? makeTapeId();
  const resultPayload = generateResult(state.params.themeKey, {
    seed: state.selection.seed,
    vow: state.params.vow,
    toll: state.params.toll,
    aura: state.params.aura,
    tone: state.params.tone,
    tempo: state.params.tempo,
    offering: state.params.offering,
    focus: state.params.focus,
    readingOrder: state.params.readingOrder
  });

  const record: TapeRecord = {
    tapeId,
    createdAt: new Date().toISOString(),
    paramsSnapshot: state.params,
    selection: state.selection,
    resultPayload
  };

  writeRecord(record);
  return { tapeId, record };
};
