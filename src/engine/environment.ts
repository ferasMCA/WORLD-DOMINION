
export interface EnvironmentalData {
  countryId: string;
  annualCarbonEmissions: number;
  renewableEnergyShare: number;
  forestCoverage: number;
  airQuality: number;
  waterQuality: number;
  wasteRecyclingRate: number;
  biodiversity: number;
  environmentalBudget: number;
  population: number;
}

export interface EnvironmentalPolicy {
  id: string;
  name: string;
  cost: number;
  carbonReduction: number;
  airQualityImprovement: number;
  waterQualityImprovement: number;
  forestGrowth: number;
  active: boolean;
}

export interface EnvironmentalReport {
  countryId: string;
  environmentalScore: number;
  annualCarbonEmissions: number;
  renewableEnergyShare: number;
  forestCoverage: number;
  airQuality: number;
  waterQuality: number;
  recyclingRate: number;
  biodiversity: number;
  environmentalStatus: string;
  emissionsPerCapita: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function validateEnvironment(
  data: EnvironmentalData
): boolean {
  return (
    data.countryId.trim().length > 0 &&
    data.annualCarbonEmissions >= 0 &&
    data.renewableEnergyShare >= 0 &&
    data.renewableEnergyShare <= 100 &&
    data.forestCoverage >= 0 &&
    data.forestCoverage <= 100 &&
    data.airQuality >= 0 &&
    data.airQuality <= 100 &&
    data.waterQuality >= 0 &&
    data.waterQuality <= 100 &&
    data.wasteRecyclingRate >= 0 &&
    data.wasteRecyclingRate <= 100 &&
    data.biodiversity >= 0 &&
    data.biodiversity <= 100 &&
    data.environmentalBudget >= 0 &&
    data.population > 0
  );
}

export function calculateEnvironmentalReport(
  data: EnvironmentalData
): EnvironmentalReport {
  const environmentalScore = Number(
    (
      data.renewableEnergyShare * 0.15 +
      data.forestCoverage * 0.15 +
      data.airQuality * 0.20 +
      data.waterQuality * 0.15 +
      data.wasteRecyclingRate * 0.15 +
      data.biodiversity * 0.20
    ).toFixed(2)
  );

  const environmentalStatus =
    environmentalScore >= 85 ? "ممتاز" :
    environmentalScore >= 70 ? "جيد" :
    environmentalScore >= 50 ? "متوسط" :
    "ضعيف";

  return {
    countryId: data.countryId,
    environmentalScore,
    annualCarbonEmissions: data.annualCarbonEmissions,
    renewableEnergyShare: data.renewableEnergyShare,
    forestCoverage: data.forestCoverage,
    airQuality: data.airQuality,
    waterQuality: data.waterQuality,
    recyclingRate: data.wasteRecyclingRate,
    biodiversity: data.biodiversity,
    environmentalStatus,
    emissionsPerCapita:
      data.annualCarbonEmissions / data.population
  };
}

export function applyEnvironmentalPolicy(
  data: EnvironmentalData,
  policy: EnvironmentalPolicy
): EnvironmentalData {
  if (!policy.active || policy.cost > data.environmentalBudget) {
    return { ...data };
  }

  return {
    ...data,
    annualCarbonEmissions: Math.max(
      0,
      data.annualCarbonEmissions *
      (1 - clamp(policy.carbonReduction) / 100)
    ),
    airQuality: clamp(
      data.airQuality + policy.airQualityImprovement
    ),
    waterQuality: clamp(
      data.waterQuality + policy.waterQualityImprovement
    ),
    forestCoverage: clamp(
      data.forestCoverage + policy.forestGrowth
    ),
    environmentalBudget:
      data.environmentalBudget - policy.cost
  };
}

export function estimateClimateImpact(
  data: EnvironmentalData
) {
  const emissionsPerCapita =
    data.annualCarbonEmissions /
    Math.max(1, data.population);

  return {
    emissionsPerCapita,
    climatePressure: clamp(
      emissionsPerCapita * 10
    ),
    renewableTransitionGap:
      100 - clamp(data.renewableEnergyShare),
    forestRestorationGap:
      100 - clamp(data.forestCoverage)
  };
}

export function calculateRecyclingImpact(
  wasteAmount: number,
  recyclingRate: number
) {
  const rate = clamp(recyclingRate) / 100;

  return {
    recycledWaste: wasteAmount * rate,
    unrecycledWaste: wasteAmount * (1 - rate)
  };
}
