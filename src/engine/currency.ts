
export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export interface ExchangeRate {
  baseCurrency: string;
  quoteCurrency: string;
  rate: number;
  lastUpdated: string;
}

export interface CurrencyMarket {
  currency: Currency;
  exchangeRates: ExchangeRate[];
  foreignReserves: number;
  moneySupply: number;
  inflationRate: number;
  marketConfidence: number;
}

export interface CurrencyPressure {
  tradeBalance: number;
  foreignInvestment: number;
  interestRate: number;
  politicalStability: number;
  reserveChange: number;
}

export interface CurrencySimulationResult {
  previousRate: number;
  newRate: number;
  percentageChange: number;
  marketPressure: number;
}

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.min(max, Math.max(min, value));

export function validateCurrencyMarket(
  market: CurrencyMarket
): void {
  if (
    !market.currency.code ||
    !Number.isFinite(market.foreignReserves) ||
    market.foreignReserves < 0 ||
    !Number.isFinite(market.moneySupply) ||
    market.moneySupply <= 0 ||
    !Number.isFinite(market.inflationRate) ||
    !Number.isFinite(market.marketConfidence) ||
    market.marketConfidence < 0 ||
    market.marketConfidence > 100
  ) {
    throw new Error("Invalid currency market data.");
  }

  for (const exchange of market.exchangeRates) {
    if (
      !Number.isFinite(exchange.rate) ||
      exchange.rate <= 0
    ) {
      throw new Error("Exchange rates must be positive.");
    }
  }
}

export function convertCurrency(
  amount: number,
  exchangeRate: number
): number {
  if (
    !Number.isFinite(amount) ||
    amount < 0 ||
    !Number.isFinite(exchangeRate) ||
    exchangeRate <= 0
  ) {
    throw new Error("Invalid currency conversion.");
  }

  return amount * exchangeRate;
}

export function findExchangeRate(
  rates: ExchangeRate[],
  baseCurrency: string,
  quoteCurrency: string
): number | null {
  if (baseCurrency === quoteCurrency) return 1;

  const direct = rates.find(
    (rate) =>
      rate.baseCurrency === baseCurrency &&
      rate.quoteCurrency === quoteCurrency
  );

  if (direct) return direct.rate;

  const inverse = rates.find(
    (rate) =>
      rate.baseCurrency === quoteCurrency &&
      rate.quoteCurrency === baseCurrency
  );

  return inverse ? 1 / inverse.rate : null;
}

export function calculateCurrencyPressure(
  pressure: CurrencyPressure
): number {
  const values = Object.values(pressure);

  if (!values.every(Number.isFinite)) {
    throw new Error("Currency pressure values must be finite.");
  }

  return (
    pressure.tradeBalance * 0.000001 +
    pressure.foreignInvestment * 0.000001 +
    pressure.interestRate * 0.15 +
    pressure.politicalStability * 0.04 +
    pressure.reserveChange * 0.000001
  );
}

export function simulateExchangeRate(
  previousRate: number,
  pressure: CurrencyPressure
): CurrencySimulationResult {
  if (!Number.isFinite(previousRate) || previousRate <= 0) {
    throw new Error("Previous exchange rate must be positive.");
  }

  const marketPressure =
    calculateCurrencyPressure(pressure);

  const percentageChange = clamp(
    marketPressure,
    -10,
    10
  );

  const newRate =
    previousRate * (1 - percentageChange / 100);

  return {
    previousRate,
    newRate,
    percentageChange,
    marketPressure
  };
}

export function calculateReserveCoverage(
  foreignReserves: number,
  monthlyImportValue: number
): number {
  if (
    !Number.isFinite(foreignReserves) ||
    !Number.isFinite(monthlyImportValue) ||
    foreignReserves < 0 ||
    monthlyImportValue < 0
  ) {
    throw new Error("Invalid reserve coverage inputs.");
  }

  if (monthlyImportValue === 0) {
    return Infinity;
  }

  return foreignReserves / monthlyImportValue;
}

export function updateMarketConfidence(
  currentConfidence: number,
  stabilityChange: number,
  inflationChange: number
): number {
  if (
    !Number.isFinite(currentConfidence) ||
    !Number.isFinite(stabilityChange) ||
    !Number.isFinite(inflationChange)
  ) {
    throw new Error("Invalid market confidence inputs.");
  }

  const updated =
    currentConfidence +
    stabilityChange * 0.3 -
    inflationChange * 0.2;

  return clamp(updated, 0, 100);
}
