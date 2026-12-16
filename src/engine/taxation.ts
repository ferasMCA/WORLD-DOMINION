
export type TaxCategory =
  | "income"
  | "corporate"
  | "vat"
  | "customs"
  | "natural_resources";

export interface TaxRates {
  incomeTax: number;
  corporateTax: number;
  vat: number;
  customsDuty: number;
  resourceRoyalty: number;
}

export interface TaxBase {
  taxableIncome: number;
  corporateProfits: number;
  taxableConsumption: number;
  importValue: number;
  naturalResourceRevenue: number;
}

export interface TaxRevenue {
  incomeTaxRevenue: number;
  corporateTaxRevenue: number;
  vatRevenue: number;
  customsRevenue: number;
  resourceRevenue: number;
  totalRevenue: number;
}

export interface TaxSystem {
  rates: TaxRates;
  collectionEfficiency: number;
}

export const DEFAULT_TAX_SYSTEM: TaxSystem = {
  rates: {
    incomeTax: 15,
    corporateTax: 20,
    vat: 19,
    customsDuty: 8,
    resourceRoyalty: 10
  },
  collectionEfficiency: 0.9
};

function validateRate(rate: number): void {
  if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
    throw new Error("Tax rates must be between 0 and 100.");
  }
}

function validateBase(base: TaxBase): void {
  for (const value of Object.values(base)) {
    if (!Number.isFinite(value) || value < 0) {
      throw new Error("Tax bases must be finite non-negative numbers.");
    }
  }
}

export function validateTaxSystem(
  system: TaxSystem
): void {
  Object.values(system.rates).forEach(validateRate);

  if (
    !Number.isFinite(system.collectionEfficiency) ||
    system.collectionEfficiency < 0 ||
    system.collectionEfficiency > 1
  ) {
    throw new Error("Collection efficiency must be between 0 and 1.");
  }
}

export function calculateTaxRevenue(
  system: TaxSystem,
  base: TaxBase
): TaxRevenue {
  validateTaxSystem(system);
  validateBase(base);

  const efficiency = system.collectionEfficiency;
  const rates = system.rates;

  const incomeTaxRevenue =
    base.taxableIncome * rates.incomeTax / 100 * efficiency;

  const corporateTaxRevenue =
    base.corporateProfits * rates.corporateTax / 100 * efficiency;

  const vatRevenue =
    base.taxableConsumption * rates.vat / 100 * efficiency;

  const customsRevenue =
    base.importValue * rates.customsDuty / 100 * efficiency;

  const resourceRevenue =
    base.naturalResourceRevenue *
    rates.resourceRoyalty / 100 *
    efficiency;

  const totalRevenue =
    incomeTaxRevenue +
    corporateTaxRevenue +
    vatRevenue +
    customsRevenue +
    resourceRevenue;

  return {
    incomeTaxRevenue,
    corporateTaxRevenue,
    vatRevenue,
    customsRevenue,
    resourceRevenue,
    totalRevenue
  };
}

export function updateTaxRate(
  system: TaxSystem,
  category: keyof TaxRates,
  newRate: number
): TaxSystem {
  validateRate(newRate);

  return {
    ...system,
    rates: {
      ...system.rates,
      [category]: newRate
    }
  };
}

export function updateCollectionEfficiency(
  system: TaxSystem,
  efficiency: number
): TaxSystem {
  const updated = {
    ...system,
    collectionEfficiency: efficiency
  };

  validateTaxSystem(updated);
  return updated;
}

export function calculateEffectiveTaxRate(
  revenue: number,
  taxBase: number
): number {
  if (
    !Number.isFinite(revenue) ||
    !Number.isFinite(taxBase) ||
    revenue < 0 ||
    taxBase <= 0
  ) {
    return 0;
  }

  return (revenue / taxBase) * 100;
}

export function calculateTaxChange(
  previousRevenue: number,
  currentRevenue: number
): number {
  if (
    !Number.isFinite(previousRevenue) ||
    !Number.isFinite(currentRevenue) ||
    previousRevenue < 0 ||
    currentRevenue < 0
  ) {
    throw new Error("Revenue values must be non-negative.");
  }

  if (previousRevenue === 0) {
    return currentRevenue === 0 ? 0 : 100;
  }

  return (
    (currentRevenue - previousRevenue) /
    previousRevenue
  ) * 100;
      }
