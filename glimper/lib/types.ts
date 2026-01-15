export type ThemeKey = "love" | "work" | "destiny" | "protection";

export type Step =
  | "gate"
  | "theme"
  | "question"
  | "vow"
  | "toll"
  | "aura"
  | "intention"
  | "offering"
  | "alignment"
  | "matrix"
  | "interpretation"
  | "result";

export type Tone = "truth" | "guidance" | "warning";
export type Tempo = "act" | "observe" | "hold";
export type Vow = "truth" | "guidance" | "cut";
export type Toll = "time" | "bond";
export type Aura = "clear" | "mist" | "glow";
export type Offering = "jade" | "bone" | "feather" | "seed";
export type Focus = "self" | "others";
export type ReadingOrder = "past-present-future" | "present-past-future";

export type SentenceItem = {
  id: string;
  text: string;
  tags: number[];
};

export type ResultPayload = {
  themeKey: ThemeKey;
  seed: number;
  seedSentence: SentenceItem;
  past: SentenceItem;
  present: SentenceItem;
  future: SentenceItem;
  advice: SentenceItem[];
  taboo: SentenceItem;
  readingOrder: ReadingOrder;
  focus: Focus;
};

export type ParamsSnapshot = {
  themeKey?: ThemeKey;
  questionText?: string;
  questionDone?: boolean;
  vow?: Vow;
  toll?: Toll;
  aura?: Aura;
  tone?: Tone;
  tempo?: Tempo;
  offering?: Offering;
  alignmentDone?: boolean;
  readingOrder?: ReadingOrder;
  focus?: Focus;
};

export type SelectionState = {
  seed?: number;
  userPick?: number;
  autoPicks?: number[];
};

export type FlowState = {
  step: Step;
  params: ParamsSnapshot;
  selection: SelectionState;
  resultGenerated: boolean;
  tapeId?: string;
};

export type TapeRecord = {
  tapeId: string;
  createdAt: string;
  paramsSnapshot: ParamsSnapshot;
  selection: SelectionState;
  resultPayload: ResultPayload;
};
