import { CATEGORY_IDS, CategoryId, Word, WORDS } from "../constants/words";

export const MIN_PLAYERS = 3;
export const MAX_PLAYERS = 8;
export const MIN_DURATION = 1;
export const MAX_DURATION = 10;

export type Setup = {
  players: number;
  spies: number;
  duration: number;
  category: CategoryId;
};

export type Winner = "spies" | "group";

/** Pse u kry loja: grupi akuzoi gabim, ose spiunat e qelluan / nuk e qelluan fjalen. */
export type Ending = "wrongVote" | "wordGuessed" | "wordMissed";

export type Round = {
  category: CategoryId;
  players: number;
  spies: number[];
  word: Word;
  ending?: Ending;
};

export const DEFAULT_SETUP: Setup = { players: 3, spies: 1, duration: 5, category: "places" };

export function maxSpies(players: number) {
  if (players <= 4) return 1;
  if (players <= 6) return 2;
  return 3;
}

function clamp(value: unknown, min: number, max: number, fallback: number) {
  const number = Math.round(Number(value));
  return Number.isFinite(number) ? Math.max(min, Math.min(max, number)) : fallback;
}

/** E ban te vlefshem qdo setup, edhe ate qe vjen prej databazes. */
export function toValidSetup(input: Partial<Record<keyof Setup, unknown>>): Setup {
  const players = clamp(input.players, MIN_PLAYERS, MAX_PLAYERS, DEFAULT_SETUP.players);
  return {
    players,
    spies: clamp(input.spies, 1, maxSpies(players), DEFAULT_SETUP.spies),
    duration: clamp(input.duration, MIN_DURATION, MAX_DURATION, DEFAULT_SETUP.duration),
    category: CATEGORY_IDS.find((id) => id === input.category) ?? DEFAULT_SETUP.category,
  };
}

function randomIndex(length: number) {
  return Math.floor(Math.random() * length);
}

/** Nuk e jep te njejten fjale dy here rresht. */
export function dealRound(setup: Setup, previousWordId?: string): Round {
  const words = WORDS[setup.category].filter((word) => word.id !== previousWordId);
  const spies = new Set<number>();
  while (spies.size < setup.spies) spies.add(randomIndex(setup.players));

  return {
    category: setup.category,
    players: setup.players,
    spies: [...spies].sort((a, b) => a - b),
    word: words[randomIndex(words.length)],
  };
}

export function allSpiesCaught(round: Round, accused: number[]) {
  return accused.length === round.spies.length && round.spies.every((spy) => accused.includes(spy));
}

export function winnerOf(ending: Ending): Winner {
  return ending === "wordMissed" ? "group" : "spies";
}
