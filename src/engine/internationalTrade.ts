
export type TradeDirection = "export" | "import";

export interface TradeTransaction {
  id: string;
  countryId: string;
  partnerId: string;
  product: string;
  sector: string;
  direction: TradeDirection;
  value: number;
  tariffRate: number;
  month: number;
  year: number;
}

export interface TradeAgreementData {
  id: string;
  countryA: string;
  countryB: string;
  tariffReduction: number;
  active: boolean;
}

export interface CountryTradeReport {
  countryId: string;
  exports: number;
  imports: number;
  tradeBalance: number;
  exportPartners: number;
  importPartners: number;
  largestPartner: string | null;
  tradeDependency: number;
}

export function validateTransaction(
  transaction: TradeTransaction
): boolean {
  return (
    transaction.id.trim().length > 0 &&
    transaction.countryId !== transaction.partnerId &&
    transaction.product.trim().length > 0 &&
    transaction.value >= 0 &&
    Number.isFinite(transaction.value) &&
    transaction.tariffRate >= 0 &&
    transaction.tariffRate <= 100 &&
    transaction.month >= 1 &&
    transaction.month <= 12 &&
    Number.isInteger(transaction.year)
  );
}

export function calculateTransactionTariff(
  transaction: TradeTransaction
): number {
  return (
    transaction.value *
    (transaction.tariffRate / 100)
  );
}

export function calculateCountryTradeReport(
  countryId: string,
  transactions: TradeTransaction[]
): CountryTradeReport {
  const relevant = transactions.filter(
    (transaction) =>
      transaction.countryId === countryId &&
      validateTransaction(transaction)
  );

  const exports = relevant
    .filter((item) => item.direction === "export")
    .reduce((sum, item) => sum + item.value, 0);

  const imports = relevant
    .filter((item) => item.direction === "import")
    .reduce((sum, item) => sum + item.value, 0);

  const partnerTotals = new Map<string, number>();
  const exportPartners = new Set<string>();
  const importPartners = new Set<string>();

  for (const transaction of relevant) {
    partnerTotals.set(
      transaction.partnerId,
      (partnerTotals.get(transaction.partnerId) ?? 0) +
        transaction.value
    );

    if (transaction.direction === "export") {
      exportPartners.add(transaction.partnerId);
    } else {
      importPartners.add(transaction.partnerId);
    }
  }

  let largestPartner: string | null = null;
  let largestValue = 0;

  for (const [partner, value] of partnerTotals) {
    if (value > largestValue) {
      largestValue = value;
      largestPartner = partner;
    }
  }

  const totalTrade = exports + imports;

  const tradeDependency =
    totalTrade > 0
      ? Math.min(100, (largestValue / totalTrade) * 100)
      : 0;

  return {
    countryId,
    exports,
    imports,
    tradeBalance: exports - imports,
    exportPartners: exportPartners.size,
    importPartners: importPartners.size,
    largestPartner,
    tradeDependency: Number(tradeDependency.toFixed(2))
  };
}

export function applyTradeAgreement(
  agreement: TradeAgreementData,
  currentTariff: number
): number {
  if (!agreement.active) return currentTariff;

  const reduction = Math.max(
    0,
    Math.min(100, agreement.tariffReduction)
  );

  return Math.max(
    0,
    currentTariff * (1 - reduction / 100)
  );
}

export function getTradeBalanceStatus(
  balance: number
): "surplus" | "deficit" | "balanced" {
  if (balance > 0) return "surplus";
  if (balance < 0) return "deficit";
  return "balanced";
}

export function calculateTradeGrowth(
  currentValue: number,
  previousValue: number
): number | null {
  if (previousValue <= 0) return null;

  return Number(
    (((currentValue - previousValue) / previousValue) * 100)
      .toFixed(2)
  );
    }
