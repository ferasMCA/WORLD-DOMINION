
export type ProductionSector =
  | "industry"
  | "agriculture"
  | "energy"
  | "mining"
  | "construction"
  | "technology"
  | "services";

export interface ProductionFacility {
  id: string;
  name: string;
  sector: ProductionSector;
  capitalValue: number;
  workforce: number;
  productivity: number;
  capacity: number;
  utilization: number;
  operatingCost: number;
  productionValue: number;
}

export interface ProductionResult {
  facilityId: string;
  theoreticalCapacity: number;
  actualProduction: number;
  unusedCapacity: number;
  operatingCost: number;
  netProductionValue: number;
  efficiency: number;
}

export interface NationalProductionReport {
  totalProduction: number;
  totalOperatingCosts: number;
  totalNetValue: number;
  totalUnusedCapacity: number;
  facilitiesCount: number;
  sectorProduction: Record<ProductionSector, number>;
}

const sectors: ProductionSector[] = [
  "industry",
  "agriculture",
  "energy",
  "mining",
  "construction",
  "technology",
  "services"
];

function valid(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

export function validateFacility(
  facility: ProductionFacility
): string[] {
  const errors: string[] = [];

  if (!facility.id.trim()) {
    errors.push("معرّف المنشأة مطلوب.");
  }

  if (!facility.name.trim()) {
    errors.push("اسم المنشأة مطلوب.");
  }

  if (!sectors.includes(facility.sector)) {
    errors.push("القطاع الإنتاجي غير صالح.");
  }

  const numericFields = [
    facility.capitalValue,
    facility.workforce,
    facility.productivity,
    facility.capacity,
    facility.utilization,
    facility.operatingCost,
    facility.productionValue
  ];

  if (!numericFields.every(valid)) {
    errors.push("توجد قيمة رقمية غير صالحة.");
  }

  if (facility.utilization > 100) {
    errors.push("نسبة استغلال الطاقة لا يمكن أن تتجاوز 100%.");
  }

  return errors;
}

export function calculateFacilityProduction(
  facility: ProductionFacility
): ProductionResult {
  const errors = validateFacility(facility);

  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  const theoreticalCapacity = facility.capacity;

  const actualProduction =
    theoreticalCapacity * (facility.utilization / 100);

  const unusedCapacity =
    theoreticalCapacity - actualProduction;

  const productionValue =
    facility.productionValue * (facility.utilization / 100);

  const netProductionValue =
    productionValue - facility.operatingCost;

  return {
    facilityId: facility.id,
    theoreticalCapacity,
    actualProduction,
    unusedCapacity,
    operatingCost: facility.operatingCost,
    netProductionValue,
    efficiency:
      theoreticalCapacity > 0
        ? (actualProduction / theoreticalCapacity) * 100
        : 0
  };
}

export function calculateNationalProduction(
  facilities: ProductionFacility[]
): NationalProductionReport {
  const sectorProduction: Record<ProductionSector, number> = {
    industry: 0,
    agriculture: 0,
    energy: 0,
    mining: 0,
    construction: 0,
    technology: 0,
    services: 0
  };

  let totalProduction = 0;
  let totalOperatingCosts = 0;
  let totalNetValue = 0;
  let totalUnusedCapacity = 0;

  for (const facility of facilities) {
    const result = calculateFacilityProduction(facility);

    totalProduction += result.actualProduction;
    totalOperatingCosts += result.operatingCost;
    totalNetValue += result.netProductionValue;
    totalUnusedCapacity += result.unusedCapacity;

    sectorProduction[facility.sector] +=
      result.actualProduction;
  }

  return {
    totalProduction,
    totalOperatingCosts,
    totalNetValue,
    totalUnusedCapacity,
    facilitiesCount: facilities.length,
    sectorProduction
  };
}
