
import type {
  Country,
  GameState
} from "../types/game";

import { validateGameState } from "./gameValidation";

interface TestResult {
  name: string;
  passed: boolean;
  message: string;
}

function createTestCountry(id: string): Country {
  return {
    id,
    name: "Test Country",
    officialName: "Test Country Republic",
    flag: "🏳️",
    capital: "Test City",
    continent: "Africa",
    government: "Republic",
    leader: "Test Leader",

    economic: {
      gdp: 100_000_000_000,
      gdpGrowth: 3,
      inflation: 2,
      unemployment: 5,
      governmentRevenue: 20_000_000_000,
      governmentExpenditure: 18_000_000_000,
      publicDebt: 30_000_000_000,
      exports: 10_000_000_000,
      imports: 8_000_000_000,
      foreignReserves: 15_000_000_000,
      currency: "TST"
    },

    military: {
      personnel: 50000,
      defenseBudget: 2_000_000_000,
      airPower: 60,
      navalPower: 40,
      landPower: 65,
      readiness: 80
    },

    population: {
      total: 10_000_000,
      annualGrowth: 1.5,
      urbanization: 60,
      lifeExpectancy: 75,
      literacyRate: 90
    },

    resources: {
      oil: 100,
      naturalGas: 100,
      coal: 50,
      uranium: 10,
      iron: 200,
      gold: 30,
      agriculturalLand: 500,
      freshwater: 300
    },

    stability: 80,
    internationalInfluence: 50,
    technologyLevel: 60,
    happiness: 75
  };
}

function createTestState(
  countries: Country[]
): GameState {
  return {
    selectedCountryId: countries[0]?.id ?? null,
    date: {
      month: 1,
      year: 2026,
      turn: 1
    },
    isStarted: true,
    countries,
    relations: []
  };
}

export function runGameValidationTests(): TestResult[] {
  const results: TestResult[] = [];

  function test(
    name: string,
    callback: () => void
  ): void {
    try {
      callback();

      results.push({
        name,
        passed: true,
        message: "نجح الاختبار."
      });
    } catch (error) {
      results.push({
        name,
        passed: false,
        message:
          error instanceof Error
            ? error.message
            : "خطأ غير معروف."
      });
    }
  }

  test("الدولة الصحيحة", () => {
    const state = createTestState([
      createTestCountry("TST")
    ]);

    const report = validateGameState(state);

    if (!report.valid) {
      throw new Error("الدولة الصحيحة تم رفضها.");
    }
  });

  test("اكتشاف الدول المكررة", () => {
    const country = createTestCountry("TST");

    const state = createTestState([
      country,
      { ...country }
    ]);

    const report = validateGameState(state);

    if (report.errors === 0) {
      throw new Error("لم يتم اكتشاف المعرف المكرر.");
    }
  });

  test("اكتشاف دولة مختارة غير موجودة", () => {
    const state = createTestState([
      createTestCountry("TST")
    ]);

    state.selectedCountryId = "UNKNOWN";

    const report = validateGameState(state);

    if (report.warnings === 0) {
      throw new Error("لم يتم اكتشاف الدولة المختارة.");
    }
  });

  test("اكتشاف تاريخ غير صالح", () => {
    const state = createTestState([
      createTestCountry("TST")
    ]);

    state.date.month = 13;

    const report = validateGameState(state);

    if (report.valid) {
      throw new Error("لم يتم اكتشاف التاريخ غير الصالح.");
    }
  });

  return results;
}
