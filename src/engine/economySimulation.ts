
import type { EconomicData } from "../types/game";

const MONTHS_PER_YEAR = 12;

function safeNumber(value: number): number {
  return Number.isFinite(value) ? value : 0;
}

function nonNegative(value: number): number {
  return Math.max(0, safeNumber(value));
}

function annualToMonthlyRate(rate: number): number {
  return Math.pow(1 + rate / 100, 1 / MONTHS_PER_YEAR) - 1;
}

export interface MonthlyEconomicReport {
  previousGDP: number;
  currentGDP: number;
  gdpChange: number;
  monthlyInflation: number;
  budgetBalance: number;
  debtChange: number;
  tradeBalance: number;
  reserveChange: number;
}

export interface MonthlySimulationResult {
  economy: EconomicData;
  report: MonthlyEconomicReport;
}

export function simulateEconomicMonth(
  current: EconomicData
): MonthlySimulationResult {
  const economy = { ...current };

  const previousGDP = nonNegative(economy.gdp);

  const annualGrowth = safeNumber(economy.gdpGrowth);
  const monthlyGrowth = annualToMonthlyRate(annualGrowth);

  const currentGDP = nonNegative(
    previousGDP * (1 + monthlyGrowth)
  );

  const annualInflation = safeNumber(economy.inflation);
  const monthlyInflation = annualToMonthlyRate(
    annualInflation
  );

  const budgetBalance =
    (safeNumber(economy.governmentRevenue) -
      safeNumber(economy.governmentExpenditure)) /
    MONTHS_PER_YEAR;

  const debtChange = -budgetBalance;

  const tradeBalance =
    (safeNumber(economy.exports) -
      safeNumber(economy.imports)) /
    MONTHS_PER_YEAR;

  const reserveChange = tradeBalance;

  economy.gdp = currentGDP;

  economy.inflation =
    (Math.pow(1 + monthlyInflation, 12) - 1) * 100;

  economy.publicDebt = nonNegative(
    economy.publicDebt + debtChange
  );

  economy.foreignReserves = nonNegative(
    economy.foreignReserves + reserveChange
  );

  return {
    economy,
    report: {
      previousGDP,
      currentGDP,
      gdpChange: currentGDP - previousGDP,
      monthlyInflation,
      budgetBalance,
      debtChange,
      tradeBalance,
      reserveChange
    }
  };
}
