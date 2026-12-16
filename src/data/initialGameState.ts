import type { GameState } from "../types/game";

export const INITIAL_GAME_STATE: GameState = {
  selectedCountryId: null,

  date: {
    month: 1,
    year: 2026,
    turn: 0
  },

  isStarted: false,

  countries: [],

  relations: []
};

export const GAME_CONFIG = {
  gameName: "WORLD DOMINION",

  initialYear: 2026,

  monthsPerYear: 12,

  daysPerMonth: 30,

  autosaveEnabled: true,

  difficultyLevels: [
    "Easy",
    "Normal",
    "Hard",
    "Realistic"
  ] as const,

  simulationSpeed: 1,

  maximumCountries: 250
} as const;
