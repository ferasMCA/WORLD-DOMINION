
import type { EconomicData } from "../types/game";

export interface EconomicIndicators {
  budgetBalance: number;
  budgetBalanceRatio: number;
  debtToGDP: number;
  tradeBalance: number;
  reserveCoverageMonths: number;
}

export function calculateBudgetBalance(
  economy: EconomicData
): number {
  return (
    economy.governmentRevenue -
    economy.governmentExpenditure
  );
}

export function calculateBudgetBalanceRatio(
  economy: EconomicData
): number {
  if (economy.gdp <= 0) return 0;

  return (
    (calculateBudgetBalance(economy) / economy.gdp) *
    100
  );
}

export function calculateDebtToGDP(
  economy: EconomicData
): number {
  if (economy.gdp <= 0) return 0;

  return (economy.publicDebt / economy.gdp) * 100;
}

export function calculateTradeBalance(
  economy: EconomicData
): number {
  return economy.exports - economy.imports;
}

export function calculateReserveCoverage(
  economy: EconomicData
): number {
  if (economy.imports <= 0) return 0;

  return (
    economy.foreignReserves /
    (economy.imports / 12)
  );
}

export function calculateEconomicIndicators(
  economy: EconomicData
): EconomicIndicators {
  return {
    budgetBalance: calculateBudgetBalance(economy),

    budgetBalanceRatio:
      calculateBudgetBalanceRatio(economy),

    debtToGDP: calculateDebtToGDP(economy),

    tradeBalance: calculateTradeBalance(economy),

    reserveCoverageMonths:
      calculateReserveCoverage(economy)
  };
}
