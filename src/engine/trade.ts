
export interface TradePartner {
  countryId: string;
  exports: number;
  imports: number;
  tariffRate: number;
  tradeAgreement: boolean;
  relationship: number;
}

export interface TradeData {
  totalExports: number;
  totalImports: number;
  tradeBalance: number;
  exportGrowth: number;
  importGrowth: number;
  partners: TradePartner[];
}

export interface TradeAgreement {
  id: string;
  countryA: string;
  countryB: string;
  tariffReduction: number;
  durationMonths: number;
  active: boolean;
}

export interface TradeSummary {
  totalExports: number;
  totalImports: number;
  tradeBalance: number;
  exportShareByPartner: Record<string, number>;
  importShareByPartner: Record<string, number>;
  largestExportPartner: string | null;
  largestImportPartner: string | null;
}

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.min(max, Math.max(min, value));

function validatePartner(partner: TradePartner): void {
  if (
    !Number.isFinite(partner.exports) ||
    !Number.isFinite(partner.imports) ||
    partner.exports < 0 ||
    partner.imports < 0
  ) {
    throw new Error("Trade values must be non-negative.");
  }

  if (
    !Number.isFinite(partner.tariffRate) ||
    partner.tariffRate < 0 ||
    partner.tariffRate > 100
  ) {
    throw new Error("Tariff rate must be between 0 and 100.");
  }
}

export function calculateTradeBalance(
  exports: number,
  imports: number
): number {
  if (
    !Number.isFinite(exports) ||
    !Number.isFinite(imports) ||
    exports < 0 ||
    imports < 0
  ) {
    throw new Error("Invalid trade values.");
  }

  return exports - imports;
}

export function calculateTradeSummary(
  partners: TradePartner[]
): TradeSummary {
  partners.forEach(validatePartner);

  const totalExports = partners.reduce(
    (sum, partner) => sum + partner.exports,
    0
  );

  const totalImports = partners.reduce(
    (sum, partner) => sum + partner.imports,
    0
  );

  const exportShareByPartner: Record<string, number> = {};
  const importShareByPartner: Record<string, number> = {};

  for (const partner of partners) {
    exportShareByPartner[partner.countryId] =
      totalExports > 0
        ? (partner.exports / totalExports) * 100
        : 0;

    importShareByPartner[partner.countryId] =
      totalImports > 0
        ? (partner.imports / totalImports) * 100
        : 0;
  }

  const largestExportPartner =
    [...partners].sort((a, b) => b.exports - a.exports)[0];

  const largestImportPartner =
    [...partners].sort((a, b) => b.imports - a.imports)[0];

  return {
    totalExports,
    totalImports,
    tradeBalance: totalExports - totalImports,
    exportShareByPartner,
    importShareByPartner,
    largestExportPartner:
      largestExportPartner?.countryId ?? null,
    largestImportPartner:
      largestImportPartner?.countryId ?? null
  };
}

export function calculateImportTariff(
  importValue: number,
  tariffRate: number,
  agreementReduction = 0
): number {
  if (
    !Number.isFinite(importValue) ||
    importValue < 0 ||
    !Number.isFinite(tariffRate) ||
    !Number.isFinite(agreementReduction) ||
    tariffRate < 0 ||
    tariffRate > 100 ||
    agreementReduction < 0 ||
    agreementReduction > 100
  ) {
    throw new Error("Invalid tariff calculation inputs.");
  }

  const effectiveRate =
    tariffRate * (1 - agreementReduction / 100);

  return importValue * effectiveRate / 100;
}

export function createTradeAgreement(
  agreement: TradeAgreement
): TradeAgreement {
  if (
    !agreement.id ||
    !agreement.countryA ||
    !agreement.countryB ||
    agreement.countryA === agreement.countryB ||
    !Number.isFinite(agreement.tariffReduction) ||
    agreement.tariffReduction < 0 ||
    agreement.tariffReduction > 100 ||
    !Number.isInteger(agreement.durationMonths) ||
    agreement.durationMonths <= 0
  ) {
    throw new Error("Invalid trade agreement.");
  }

  return {
    ...agreement,
    active: true
  };
}

export function applyTradeAgreement(
  partner: TradePartner,
  agreement: TradeAgreement
): TradePartner {
  validatePartner(partner);

  if (!agreement.active) return partner;

  const matches =
    partner.countryId === agreement.countryA ||
    partner.countryId === agreement.countryB;

  if (!matches) return partner;

  return {
    ...partner,
    tariffRate: clamp(
      partner.tariffRate *
        (1 - agreement.tariffReduction / 100),
      0,
      100
    ),
    tradeAgreement: true
  };
}

export function calculateTradeDependence(
  partnerExports: number,
  totalExports: number
): number {
  if (
    !Number.isFinite(partnerExports) ||
    !Number.isFinite(totalExports) ||
    partnerExports < 0 ||
    totalExports <= 0
  ) {
    return 0;
  }

  return clamp(
    (partnerExports / totalExports) * 100,
    0,
    100
  );
}

export function calculateExportGrowth(
  previousExports: number,
  currentExports: number
): number {
  if (
    previousExports < 0 ||
    currentExports < 0 ||
    !Number.isFinite(previousExports) ||
    !Number.isFinite(currentExports)
  ) {
    throw new Error("Invalid export values.");
  }

  if (previousExports === 0) {
    return currentExports === 0 ? 0 : 100;
  }

  return (
    (currentExports - previousExports) /
    previousExports
  ) * 100;
}
