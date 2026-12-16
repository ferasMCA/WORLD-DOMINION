
export type EnergySource =
  | "oil"
  | "natural_gas"
  | "coal"
  | "nuclear"
  | "solar"
  | "wind"
  | "hydro";

export interface EnergyProduction {
  source: EnergySource;
  installedCapacity: number;
  production: number;
  productionCost: number;
  carbonIntensity: number;
}

export interface EnergySector {
  productionFacilities: EnergyProduction[];
  domesticConsumption: number;
  importedEnergy: number;
  exportedEnergy: number;
  electricityPrice: number;
  storageCapacity: number;
  storedEnergy: number;
}

export interface EnergyReport {
  totalProduction: number;
  totalSupply: number;
  domesticConsumption: number;
  energySurplus: number;
  importDependence: number;
  exportRatio: number;
  averageProductionCost: number;
  estimatedEmissions: number;
  renewableShare: number;
  energySecurity: number;
}

function validateSector(sector: EnergySector): void {
  const values = [
    sector.domesticConsumption,
    sector.importedEnergy,
    sector.exportedEnergy,
    sector.electricityPrice,
    sector.storageCapacity,
    sector.storedEnergy
  ];

  if (!values.every(Number.isFinite) || values.some(v => v < 0)) {
    throw new Error("Invalid energy sector values.");
  }

  if (sector.storedEnergy > sector.storageCapacity) {
    throw new Error("Stored energy exceeds storage capacity.");
  }

  for (const facility of sector.productionFacilities) {
    if (
      !Number.isFinite(facility.installedCapacity) ||
      !Number.isFinite(facility.production) ||
      !Number.isFinite(facility.productionCost) ||
      !Number.isFinite(facility.carbonIntensity) ||
      facility.installedCapacity < 0 ||
      facility.production < 0 ||
      facility.productionCost < 0 ||
      facility.carbonIntensity < 0 ||
      facility.production > facility.installedCapacity
    ) {
      throw new Error("Invalid energy production facility.");
    }
  }
}

export function calculateTotalEnergyProduction(
  facilities: EnergyProduction[]
): number {
  return facilities.reduce(
    (total, facility) => total + facility.production,
    0
  );
}

export function calculateEnergyReport(
  sector: EnergySector
): EnergyReport {
  validateSector(sector);

  const totalProduction = calculateTotalEnergyProduction(
    sector.productionFacilities
  );

  const totalSupply =
    totalProduction +
    sector.importedEnergy;

  const energySurplus =
    totalSupply -
    sector.domesticConsumption -
    sector.exportedEnergy;

  const importDependence =
    totalSupply > 0
      ? (sector.importedEnergy / totalSupply) * 100
      : 0;

  const exportRatio =
    totalProduction > 0
      ? (sector.exportedEnergy / totalProduction) * 100
      : 0;

  const productionCost = sector.productionFacilities.reduce(
    (total, facility) =>
      total + facility.production * facility.productionCost,
    0
  );

  const averageProductionCost =
    totalProduction > 0
      ? productionCost / totalProduction
      : 0;

  const estimatedEmissions =
    sector.productionFacilities.reduce(
      (total, facility) =>
        total + facility.production * facility.carbonIntensity,
      0
    );

  const renewableSources: EnergySource[] = [
    "solar",
    "wind",
    "hydro"
  ];

  const renewableProduction =
    sector.productionFacilities
      .filter(facility =>
        renewableSources.includes(facility.source)
      )
      .reduce(
        (total, facility) => total + facility.production,
        0
      );

  const renewableShare =
    totalProduction > 0
      ? (renewableProduction / totalProduction) * 100
      : 0;

  const energySecurity =
    sector.domesticConsumption > 0
      ? Math.min(
          100,
          Math.max(
            0,
            (totalSupply / sector.domesticConsumption) * 100
          )
        )
      : 100;

  return {
    totalProduction,
    totalSupply,
    domesticConsumption: sector.domesticConsumption,
    energySurplus,
    importDependence,
    exportRatio,
    averageProductionCost,
    estimatedEmissions,
    renewableShare,
    energySecurity
  };
}

export function calculateEnergyBalance(
  production: number,
  imports: number,
  consumption: number,
  exports: number
): number {
  const values = [production, imports, consumption, exports];

  if (!values.every(Number.isFinite) || values.some(v => v < 0)) {
    throw new Error("Invalid energy balance values.");
  }

  return production + imports - consumption - exports;
}

export function updateEnergyProduction(
  facility: EnergyProduction,
  productionChange: number
): EnergyProduction {
  if (!Number.isFinite(productionChange)) {
    throw new Error("Production change must be finite.");
  }

  const production = Math.min(
    facility.installedCapacity,
    Math.max(0, facility.production + productionChange)
  );

  return {
    ...facility,
    production
  };
}

export function calculateEnergyExportCapacity(
  production: number,
  domesticConsumption: number
): number {
  if (
    !Number.isFinite(production) ||
    !Number.isFinite(domesticConsumption) ||
    production < 0 ||
    domesticConsumption < 0
  ) {
    throw new Error("Invalid energy capacity values.");
  }

  return Math.max(0, production - domesticConsumption);
}

export function calculateRenewableTargetProgress(
  currentShare: number,
  targetShare: number
): number {
  if (
    !Number.isFinite(currentShare) ||
    !Number.isFinite(targetShare) ||
    currentShare < 0 ||
    targetShare <= 0
  ) {
    return 0;
  }

  return Math.min(100, (currentShare / targetShare) * 100);
}
