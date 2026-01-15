import { hashString, seededRandom } from "./random";
import type {
  Aura,
  Focus,
  Offering,
  ReadingOrder,
  ResultPayload,
  SentenceItem,
  ThemeKey,
  Tone,
  Vow,
  Toll,
  Tempo
} from "./types";

const dims = [
  "clarity",
  "metaphor",
  "hope",
  "severity",
  "action",
  "patience",
  "boundary",
  "social"
] as const;

type Weight = number[];

const baseSlotWeights: Record<string, Weight> = {
  seed: [1, 2, 1, 0, 0, 0, 0, 0],
  past: [0, 2, 0, 0, 0, 0, 0, 0],
  present: [1, 1, 0, 1, 1, 0, 1, 0],
  future: [0, 1, 2, 0, 1, 1, 0, 0],
  advice: [2, 0, 1, 0, 2, 1, 1, 1],
  taboo: [1, 0, 0, 3, 0, 0, 2, 0]
};

const vowDeltas: Record<Vow, Weight> = {
  truth: [2, -1, 0, 1, 1, 0, 0, 0],
  guidance: [1, 0, 1, 0, 1, 1, 0, 1],
  cut: [1, -1, -1, 3, 1, -1, 2, 0]
};

const tollDeltas: Record<Toll, Weight> = {
  time: [0, 0, 1, 0, -1, 2, 0, 0],
  bond: [0, 0, 0, 1, 0, 0, 2, 2]
};

const auraDeltas: Record<Aura, Weight> = {
  clear: [2, -1, 0, 0, 1, 0, 0, 0],
  mist: [-1, 3, 0, 0, -1, 1, 0, 0],
  glow: [0, 1, 3, -1, 1, 0, 0, 0]
};

const toneDeltas: Record<Tone, Weight> = {
  truth: [2, 0, 0, 1, 0, 0, 0, 0],
  guidance: [1, 0, 1, 0, 1, 1, 0, 1],
  warning: [0, 0, -1, 3, 0, 0, 1, 0]
};

const tempoDeltas: Record<Tempo, Weight> = {
  act: [1, 0, 0, 0, 3, -1, 0, 0],
  observe: [0, 1, 0, 1, 0, 1, 1, 0],
  hold: [0, 0, 0, 0, -1, 3, 0, 0]
};

const offeringDeltas: Record<Offering, Weight> = {
  jade: [2, 0, 0, 0, 0, 0, 1, 0],
  bone: [0, 0, -1, 2, 0, 0, 3, 0],
  feather: [0, 1, 1, 0, 2, 0, 0, 0],
  seed: [0, 0, 2, 0, 0, 3, 0, 0]
};

const focusDeltas: Record<Focus, Weight> = {
  self: [1, 0, 0, 0, 0, 0, 1, -1],
  others: [0, 0, 0, 0, 0, 0, 0, 3]
};

const library: Record<
  ThemeKey,
  Record<keyof typeof baseSlotWeights, SentenceItem[]>
> = {
  love: {
    seed: [
      { id: "l-seed-1", text: "The heart keeps a quiet ember.", tags: [2, 1, 1, 0, 0, 1, 0, 1] },
      { id: "l-seed-2", text: "A soft promise hums under the noise.", tags: [1, 2, 2, 0, 0, 1, 0, 1] },
      { id: "l-seed-3", text: "Two paths lean toward the same light.", tags: [1, 1, 2, 0, 1, 0, 0, 2] }
    ],
    past: [
      { id: "l-past-1", text: "Old warmth was carried like a talisman.", tags: [0, 2, 1, 0, 0, 1, 0, 1] },
      { id: "l-past-2", text: "Echoes of closeness still mark the air.", tags: [0, 2, 1, 0, 0, 0, 0, 1] },
      { id: "l-past-3", text: "A gentle memory holds the threshold.", tags: [1, 1, 1, 0, 0, 1, 0, 1] }
    ],
    present: [
      { id: "l-pres-1", text: "The bond asks for a clear name today.", tags: [2, 1, 0, 1, 1, 0, 1, 1] },
      { id: "l-pres-2", text: "Desire circles, waiting for a true signal.", tags: [1, 1, 1, 1, 1, 0, 1, 1] },
      { id: "l-pres-3", text: "The present is a mirror with honest edges.", tags: [2, 1, 0, 1, 0, 0, 2, 0] }
    ],
    future: [
      { id: "l-fut-1", text: "A shared horizon opens if patience holds.", tags: [0, 1, 2, 0, 1, 2, 0, 2] },
      { id: "l-fut-2", text: "New vows rise after the pause.", tags: [1, 1, 2, 0, 1, 1, 0, 1] },
      { id: "l-fut-3", text: "Hope waits where the line is honored.", tags: [1, 1, 2, 0, 0, 1, 2, 1] }
    ],
    advice: [
      { id: "l-adv-1", text: "Speak one clear desire and listen.", tags: [3, 0, 1, 0, 2, 1, 1, 1] },
      { id: "l-adv-2", text: "Let the next step be simple and true.", tags: [2, 0, 1, 0, 2, 1, 1, 0] },
      { id: "l-adv-3", text: "Act now with a kind boundary.", tags: [2, 0, 1, 0, 3, 0, 2, 0] },
      { id: "l-adv-4", text: "Name the line, then soften the tone.", tags: [2, 0, 1, 0, 1, 1, 2, 1] },
      { id: "l-adv-5", text: "Make a small offer today.", tags: [1, 0, 2, 0, 3, 0, 0, 1] }
    ],
    taboo: [
      { id: "l-tab-1", text: "Do not let fear erase the line.", tags: [1, 0, 0, 3, 0, 0, 2, 0] },
      { id: "l-tab-2", text: "Avoid the sharp word that cannot return.", tags: [1, 0, 0, 2, 0, 0, 2, 0] },
      { id: "l-tab-3", text: "Do not test loyalty with silence.", tags: [1, 0, 0, 2, 0, 0, 1, 1] }
    ]
  },
  work: {
    seed: [
      { id: "w-seed-1", text: "A steady hand keeps the ledger clean.", tags: [2, 1, 1, 0, 1, 1, 0, 0] },
      { id: "w-seed-2", text: "Momentum gathers around a clear aim.", tags: [2, 1, 2, 0, 2, 0, 0, 0] },
      { id: "w-seed-3", text: "The craft remembers each honest cut.", tags: [1, 2, 1, 0, 1, 0, 1, 0] }
    ],
    past: [
      { id: "w-past-1", text: "Old output set the frame.", tags: [0, 2, 0, 0, 0, 1, 0, 0] },
      { id: "w-past-2", text: "A prior compromise left residue.", tags: [0, 2, 0, 1, 0, 0, 1, 0] },
      { id: "w-past-3", text: "Lessons were paid in long hours.", tags: [1, 1, 0, 1, 0, 1, 0, 0] }
    ],
    present: [
      { id: "w-pres-1", text: "The present demands sharp scope.", tags: [2, 1, 0, 1, 2, 0, 2, 0] },
      { id: "w-pres-2", text: "Signals are noisy; the goal is not.", tags: [2, 1, 0, 1, 1, 0, 1, 0] },
      { id: "w-pres-3", text: "Pressure rises where boundaries blur.", tags: [1, 1, 0, 2, 1, 0, 2, 0] }
    ],
    future: [
      { id: "w-fut-1", text: "A clean lane opens with discipline.", tags: [1, 1, 1, 0, 2, 2, 1, 0] },
      { id: "w-fut-2", text: "The next gate answers to patience.", tags: [0, 1, 2, 0, 1, 2, 0, 0] },
      { id: "w-fut-3", text: "A new role can lift the ceiling.", tags: [1, 1, 2, 0, 1, 1, 0, 1] }
    ],
    advice: [
      { id: "w-adv-1", text: "List the three moves that matter.", tags: [3, 0, 1, 0, 2, 1, 1, 0] },
      { id: "w-adv-2", text: "Act now on the smallest lever.", tags: [2, 0, 1, 0, 3, 0, 1, 0] },
      { id: "w-adv-3", text: "Hold a clean line with the team.", tags: [2, 0, 0, 0, 1, 2, 2, 2] },
      { id: "w-adv-4", text: "Make the next delivery visible.", tags: [2, 0, 1, 0, 2, 1, 1, 1] },
      { id: "w-adv-5", text: "Let patience protect the craft.", tags: [1, 0, 1, 0, 0, 3, 1, 0] }
    ],
    taboo: [
      { id: "w-tab-1", text: "Do not trade the boundary for speed.", tags: [1, 0, 0, 3, 0, 0, 2, 0] },
      { id: "w-tab-2", text: "Avoid the shortcut that stains the record.", tags: [1, 0, 0, 2, 0, 0, 2, 0] },
      { id: "w-tab-3", text: "Do not ignore the quiet warning.", tags: [1, 0, 0, 2, 0, 0, 1, 0] }
    ]
  },
  destiny: {
    seed: [
      { id: "d-seed-1", text: "The thread tightens when named.", tags: [2, 2, 1, 0, 0, 0, 0, 1] },
      { id: "d-seed-2", text: "A door listens to its true title.", tags: [2, 2, 1, 0, 1, 0, 0, 0] },
      { id: "d-seed-3", text: "Fate leans toward the asked path.", tags: [1, 2, 2, 0, 0, 1, 0, 0] }
    ],
    past: [
      { id: "d-past-1", text: "Old patterns shaped the offering.", tags: [0, 2, 0, 0, 0, 1, 0, 0] },
      { id: "d-past-2", text: "A prior vow colored the sky.", tags: [1, 2, 1, 0, 0, 0, 0, 0] },
      { id: "d-past-3", text: "The wheel has turned before.", tags: [0, 2, 0, 0, 0, 1, 0, 0] }
    ],
    present: [
      { id: "d-pres-1", text: "The present has a precise edge.", tags: [2, 1, 0, 1, 1, 0, 1, 0] },
      { id: "d-pres-2", text: "The signal is sharp but narrow.", tags: [2, 1, 0, 1, 1, 0, 1, 0] },
      { id: "d-pres-3", text: "A boundary reveals the true gate.", tags: [1, 1, 0, 1, 1, 0, 2, 0] }
    ],
    future: [
      { id: "d-fut-1", text: "A new lane opens if the vow holds.", tags: [1, 1, 2, 0, 1, 1, 0, 0] },
      { id: "d-fut-2", text: "Hope matures with deliberate time.", tags: [0, 1, 2, 0, 0, 2, 0, 0] },
      { id: "d-fut-3", text: "The path widens after the pause.", tags: [0, 1, 2, 0, 1, 2, 0, 0] }
    ],
    advice: [
      { id: "d-adv-1", text: "Name the path, then act now.", tags: [2, 0, 1, 0, 3, 0, 1, 0] },
      { id: "d-adv-2", text: "Clarity first, then movement.", tags: [3, 0, 1, 0, 2, 0, 1, 0] },
      { id: "d-adv-3", text: "Keep the vow simple and visible.", tags: [2, 0, 1, 0, 1, 1, 2, 0] },
      { id: "d-adv-4", text: "Hold the line to keep the sky clear.", tags: [2, 0, 0, 0, 0, 2, 2, 0] },
      { id: "d-adv-5", text: "Offer patience when the road bends.", tags: [1, 0, 1, 0, 0, 3, 0, 0] }
    ],
    taboo: [
      { id: "d-tab-1", text: "Do not cut the line before it speaks.", tags: [1, 0, 0, 3, 0, 0, 2, 0] },
      { id: "d-tab-2", text: "Avoid the vow that breaks the map.", tags: [1, 0, 0, 2, 0, 0, 2, 0] },
      { id: "d-tab-3", text: "Do not force the wheel to turn.", tags: [1, 0, 0, 2, 0, 0, 1, 0] }
    ]
  },
  protection: {
    seed: [
      { id: "p-seed-1", text: "A shield forms when the line is spoken.", tags: [2, 1, 0, 1, 0, 0, 2, 0] },
      { id: "p-seed-2", text: "Quiet vigilance keeps the gate.", tags: [2, 1, 0, 1, 0, 1, 2, 0] },
      { id: "p-seed-3", text: "The ward listens to honest breath.", tags: [1, 2, 0, 1, 0, 1, 2, 0] }
    ],
    past: [
      { id: "p-past-1", text: "Old boundaries saved the hearth.", tags: [0, 2, 0, 1, 0, 1, 2, 0] },
      { id: "p-past-2", text: "Warnings were ignored before.", tags: [0, 2, 0, 2, 0, 0, 1, 0] },
      { id: "p-past-3", text: "The watch kept the storm outside.", tags: [1, 1, 0, 1, 0, 1, 2, 0] }
    ],
    present: [
      { id: "p-pres-1", text: "The present asks for firm edges.", tags: [2, 1, 0, 2, 1, 0, 2, 0] },
      { id: "p-pres-2", text: "A clear boundary steadies the field.", tags: [2, 1, 0, 1, 0, 0, 2, 0] },
      { id: "p-pres-3", text: "The signal sharpens when you stand.", tags: [2, 1, 0, 1, 2, 0, 1, 0] }
    ],
    future: [
      { id: "p-fut-1", text: "Safety grows with patient steps.", tags: [1, 1, 1, 0, 0, 2, 2, 0] },
      { id: "p-fut-2", text: "A guarded door can still open.", tags: [1, 1, 1, 0, 1, 1, 2, 0] },
      { id: "p-fut-3", text: "Protection matures into quiet hope.", tags: [0, 1, 2, 0, 0, 2, 2, 0] }
    ],
    advice: [
      { id: "p-adv-1", text: "Name the line and keep it today.", tags: [3, 0, 0, 0, 2, 1, 2, 0] },
      { id: "p-adv-2", text: "Act now by closing one door.", tags: [2, 0, 0, 0, 3, 0, 2, 0] },
      { id: "p-adv-3", text: "Hold a calm watch with allies.", tags: [2, 0, 1, 0, 0, 2, 2, 2] },
      { id: "p-adv-4", text: "Let patience cool the storm.", tags: [1, 0, 1, 0, 0, 3, 1, 0] },
      { id: "p-adv-5", text: "Speak the boundary with kindness.", tags: [2, 0, 1, 0, 1, 1, 2, 1] }
    ],
    taboo: [
      { id: "p-tab-1", text: "Do not open what must stay shut.", tags: [1, 0, 0, 3, 0, 0, 2, 0] },
      { id: "p-tab-2", text: "Avoid the bargain that weakens the wall.", tags: [1, 0, 0, 2, 0, 0, 2, 0] },
      { id: "p-tab-3", text: "Do not ignore the warning flare.", tags: [1, 0, 0, 2, 0, 0, 1, 0] }
    ]
  }
};

const addWeights = (a: Weight, b?: Weight): Weight => {
  if (!b) {
    return [...a];
  }
  return a.map((value, index) => value + (b[index] ?? 0));
};

const buildWeights = (
  slot: keyof typeof baseSlotWeights,
  params: {
    vow?: Vow;
    toll?: Toll;
    aura?: Aura;
    tone?: Tone;
    tempo?: Tempo;
    offering?: Offering;
    focus?: Focus;
  }
) => {
  let weight = addWeights(baseSlotWeights[slot]);
  weight = addWeights(weight, params.vow ? vowDeltas[params.vow] : undefined);
  weight = addWeights(weight, params.toll ? tollDeltas[params.toll] : undefined);
  weight = addWeights(weight, params.aura ? auraDeltas[params.aura] : undefined);
  weight = addWeights(weight, params.tone ? toneDeltas[params.tone] : undefined);
  weight = addWeights(weight, params.tempo ? tempoDeltas[params.tempo] : undefined);
  weight = addWeights(weight, params.offering ? offeringDeltas[params.offering] : undefined);
  weight = addWeights(weight, params.focus ? focusDeltas[params.focus] : undefined);
  return weight;
};

const scoreItem = (item: SentenceItem, weight: Weight, seed: number, salt: string) => {
  const base = item.tags.reduce((sum, value, index) => sum + value * (weight[index] ?? 0), 0);
  const noise = (hashString(`${item.id}:${seed}:${salt}`) % 1000) / 1000;
  return base + noise;
};

const topK = (items: SentenceItem[], weight: Weight, seed: number, salt: string, k: number) => {
  return [...items]
    .map((item) => ({ item, score: scoreItem(item, weight, seed, salt) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(({ item }) => item);
};

const endsWithAction = (text: string) => {
  return /now\.$|today\.$|immediately\.$/i.test(text);
};

const selectAdvice = (
  items: SentenceItem[],
  seed: number,
  aura?: Aura,
  tempo?: Tempo
) => {
  const random = seededRandom(seed);
  const selected: SentenceItem[] = [];

  const pickAndRemove = (pool: SentenceItem[]) => {
    if (pool.length === 0) {
      return null;
    }
    const index = Math.floor(random() * pool.length);
    const [item] = pool.splice(index, 1);
    return item ?? null;
  };

  if (aura === "clear") {
    const clarityPool = items.filter((item) => item.tags[0] >= 2);
    while (selected.length < 2 && clarityPool.length > 0) {
      const item = pickAndRemove(clarityPool);
      if (item) {
        selected.push(item);
      }
    }
  }

  if (aura === "mist") {
    const metaphorPool = items.filter((item) => item.tags[1] >= 2 && endsWithAction(item.text));
    const item = pickAndRemove(metaphorPool);
    if (item && !selected.find((existing) => existing.id === item.id)) {
      selected.push(item);
    }
  }

  if (tempo === "act") {
    const actionPool = items.filter((item) => endsWithAction(item.text));
    const item = pickAndRemove(actionPool);
    if (item && !selected.find((existing) => existing.id === item.id)) {
      selected.push(item);
    }
  }

  const remaining = items.filter(
    (item) => !selected.find((existing) => existing.id === item.id)
  );

  while (selected.length < 3 && remaining.length > 0) {
    const item = pickAndRemove(remaining);
    if (item) {
      selected.push(item);
    }
  }

  return selected.slice(0, 3);
};

export const generateResult = (
  themeKey: ThemeKey,
  params: {
    vow?: Vow;
    toll?: Toll;
    aura?: Aura;
    tone?: Tone;
    tempo?: Tempo;
    offering?: Offering;
    focus?: Focus;
    readingOrder: ReadingOrder;
    seed: number;
  }
): ResultPayload => {
  const theme = library[themeKey] ?? library.destiny;
  const seedWeight = buildWeights("seed", params);
  const pastWeight = buildWeights("past", params);
  const presentWeight = buildWeights("present", params);
  const futureWeight = buildWeights("future", params);
  const adviceWeight = buildWeights("advice", params);
  const tabooWeight = buildWeights("taboo", params);

  const baseK = 5;
  const futureK = params.toll === "time" ? Math.ceil(baseK * 1.3) : baseK;
  const presentK = params.toll === "time" ? Math.max(2, Math.floor(baseK * 0.85)) : baseK;

  const seedPool = topK(theme.seed, seedWeight, params.seed, "seed", baseK);
  const pastPool = topK(theme.past, pastWeight, params.seed, "past", baseK);
  const presentPool = topK(theme.present, presentWeight, params.seed, "present", presentK);
  const futurePool = topK(theme.future, futureWeight, params.seed, "future", futureK);
  const advicePool = topK(theme.advice, adviceWeight, params.seed, "advice", baseK + 2);

  let tabooPool = topK(theme.taboo, tabooWeight, params.seed, "taboo", baseK);
  if (params.vow === "cut" || params.tone === "warning" || params.offering === "bone") {
    const strictPool = tabooPool.filter(
      (item) => item.tags[3] >= 2 && item.tags[6] >= 2
    );
    if (strictPool.length > 0) {
      tabooPool = strictPool;
    }
  }

  const rng = seededRandom(params.seed);
  const pick = (pool: SentenceItem[]) => pool[Math.floor(rng() * pool.length)];

  const seedSentence = pick(seedPool);
  const past = pick(pastPool);
  const present = pick(presentPool);
  const future = pick(futurePool);
  const advice = selectAdvice(advicePool, params.seed + 13, params.aura, params.tempo);
  const taboo = pick(tabooPool);

  return {
    themeKey,
    seed: params.seed,
    seedSentence,
    past,
    present,
    future,
    advice,
    taboo,
    readingOrder: params.readingOrder,
    focus: params.focus
  };
};
