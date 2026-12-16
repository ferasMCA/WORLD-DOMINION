
export type IndustrySector =
  | "automotive"
  | "steel"
  | "electronics"
  | "chemicals"
  | "textiles"
  | "food"
  | "pharmaceuticals"
  | "construction"
  | "machinery";

export interface IndustrialFacility {
  id: string;
  name: string;
  sector: IndustrySector;
  installedCapacity: number;
  currentProduction: number;
  unitPrice: number;
  unitCost: number;
  employees: number;
  technologyLevel: number;
  efficiency: number;
}

export interface IndustrialReport {
  totalCapacity: number;
  totalProduction: number;
  utilizationRate: number;
  totalRevenue: number;
  totalOperatingCost: number;
  operatingProfit: number;
  totalEmployees: number;
  averageTechnology: number;
  averageEfficiency: number;
}

function validateFacility(
  facility: IndustrialFacility
): void {
  const values = [
    facility.installedCapacity,
    facility.currentProduction,
    facility.unitPrice,
    facility.unitCost,
    facility.employees,
    facility.technologyLevel,
    facility.efficiency
  ];

  if (
    !facility.id ||
    !facility.name ||
    !values.every(Number.isFinite) ||
    values.some(value => value < 0)
  ) {
    throw new Error("Invalid industrial facility.");
  }

  if (
    facility.currentProduction > facility.installedCapacity ||
    facility.efficiency > 100 ||
    facility.technologyLevel > 100
  ) {
    throw new Error("Industrial facility exceeds its limits.");
  }
}

export function calculateFacilityRevenue(
  facility: IndustrialFacility
): number {
  validateFacility(facility);

  return facility.currentProduction * facility.unitPrice;
}

export function calculateFacilityCost(
  facility: IndustrialFacility
): number {
  validateFacility(facility);

  return facility.currentProduction * facility.unitCost;
}

export function calculateFacilityProfit(
  facility: IndustrialFacility
): number {
  return (
    calculateFacilityRevenue(facility) -
    calculateFacilityCost(facility)
  );
}

export function calculateIndustrialReport(
  facilities: IndustrialFacility[]
): IndustrialReport {
  facilities.forEach(validateFacility);

  const totalCapacity = facilities.reduce(
    (sum, facility) => sum + facility.installedCapacity,
    0
  );

  const totalProduction = facilities.reduce(
    (sum, facility) => sum + facility.currentProduction,
    0
  );

  const totalRevenue = facilities.reduce(
    (sum, facility) =>
      sum + calculateFacilityRevenue(facility),
    0
  );

  const totalOperatingCost = facilities.reduce(
    (sum, facility) =>
      sum + calculateFacilityCost(facility),
    0
  );

  const totalEmployees = facilities.reduce(
    (sum, facility) => sum + facility.employees,
    0
  );

  const averageTechnology =
    facilities.length > 0
      ? facilities.reduce(
          (sum, facility) =>
            sum + facility.technologyLevel,
          0
        ) / facilities.length
      : 0;

  const averageEfficiency =
    facilities.length > 0
      ? facilities.reduce(
          (sum, facility) => sum + facility.efficiency,
          0
        ) / facilities.length
      : 0;

  return {
    totalCapacity,
    totalProduction,
    utilizationRate:
      totalCapacity > 0
        ? (totalProduction / totalCapacity) * 100
        : 0,
    totalRevenue,
    totalOperatingCost,
    operatingProfit: totalRevenue - totalOperatingCost,
    totalEmployees,
    averageTechnology,
    averageEfficiency
  };
}

export function upgradeIndustrialFacility(
  facility: IndustrialFacility,
  technologyIncrease: number,
  efficiencyIncrease: number
): IndustrialFacility {
  validateFacility(facility);

  if (
    !Number.isFinite(technologyIncrease) ||
    !Number.isFinite(efficiencyIncrease)
  ) {
    throw new Error("Upgrade values must be finite.");
  }

  return {
    ...facility,
    technologyLevel: Math.min(
      100,
      facility.technologyLevel + technologyIncrease
    ),
    efficiency: Math.min(
      100,
      facility.efficiency + efficiencyIncrease
    )
  };
}

export function expandIndustrialCapacity(
  facility: IndustrialFacility,
  additionalCapacity: number
): IndustrialFacility {
  validateFacility(facility);

  if (
    !Number.isFinite(additionalCapacity) ||
    additionalCapacity <= 0
  ) {
    throw new Error("Additional capacity must be positive.");
  }

  return {
    ...facility,
    installedCapacity:
      facility.installedCapacity + additionalCapacity
  };
}

export function updateIndustrialProduction(
  facility: IndustrialFacility,
  productionChange: number
): IndustrialFacility {
  validateFacility(facility);

  if (!Number.isFinite(productionChange)) {
    throw new Error("Production change must be finite.");
  }

  return {
    ...facility,
    currentProduction: Math.min(
      facility.installedCapacity,
      Math.max(0, facility.currentProduction + productionChange)
    )
  };
}

export function getFacilitiesBySector(
  facilities: IndustrialFacility[],
  sector: IndustrySector
): IndustrialFacility[] {
  return facilities.filter(
    facility => facility.sector === sector
  );
}

export function calculateIndustrialSelfSufficiency(
  domesticProduction: number,
  domesticDemand: number
): number {
  if (
    !Number.isFinite(domesticProduction) ||
    !Number.isFinite(domesticDemand) ||
    domesticProduction < 0 ||
    domesticDemand < 0
  ) {
    throw new Error("Invalid production or demand.");
  }

  if (domesticDemand === 0) return 100;

  return Math.min(
    100,
    (domesticProduction / domesticDemand) * 100
  );
}
