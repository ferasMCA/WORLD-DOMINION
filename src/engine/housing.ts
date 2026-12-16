
export interface HousingProject {
  id: string;
  cityId: string;
  name: string;
  housingUnits: number;
  constructionCost: number;
  completion: number;
  monthlyRent: number;
  quality: number;
  populationCapacity: number;
}

export interface HousingMarket {
  countryId: string;
  population: number;
  households: number;
  availableHousing: number;
  averageHouseholdSize: number;
  averageRent: number;
  housingBudget: number;
  projects: HousingProject[];
}

export interface HousingReport {
  countryId: string;
  housingDemand: number;
  housingSupply: number;
  housingShortage: number;
  housingCoverage: number;
  averageRent: number;
  completedUnits: number;
  ongoingUnits: number;
  totalConstructionValue: number;
  estimatedUrbanCapacity: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function validateHousingProject(
  project: HousingProject
): boolean {
  return (
    project.id.trim().length > 0 &&
    project.cityId.trim().length > 0 &&
    project.housingUnits >= 0 &&
    project.constructionCost >= 0 &&
    project.completion >= 0 &&
    project.completion <= 100 &&
    project.monthlyRent >= 0 &&
    project.quality >= 0 &&
    project.quality <= 100 &&
    project.populationCapacity >= 0
  );
}

export function calculateHousingReport(
  market: HousingMarket
): HousingReport {
  const projects = market.projects.filter(
    validateHousingProject
  );

  const projectUnits = projects.reduce(
    (sum, project) =>
      sum + Math.floor(
        project.housingUnits * project.completion / 100
      ),
    0
  );

  const completedUnits = projects
    .filter((project) => project.completion >= 100)
    .reduce(
      (sum, project) => sum + project.housingUnits,
      0
    );

  const ongoingUnits = projects
    .filter(
      (project) =>
        project.completion > 0 &&
        project.completion < 100
    )
    .reduce(
      (sum, project) => sum + project.housingUnits,
      0
    );

  const housingDemand =
    market.households > 0
      ? market.households
      : Math.ceil(
          market.population /
          Math.max(1, market.averageHouseholdSize)
        );

  const housingSupply =
    market.availableHousing + projectUnits;

  const housingShortage = Math.max(
    0,
    housingDemand - housingSupply
  );

  const housingCoverage =
    housingDemand > 0
      ? clamp((housingSupply / housingDemand) * 100)
      : 100;

  return {
    countryId: market.countryId,
    housingDemand,
    housingSupply,
    housingShortage,
    housingCoverage: Number(housingCoverage.toFixed(2)),
    averageRent: market.averageRent,
    completedUnits,
    ongoingUnits,
    totalConstructionValue: projects.reduce(
      (sum, project) =>
        sum + project.constructionCost *
        project.completion / 100,
      0
    ),
    estimatedUrbanCapacity: projects.reduce(
      (sum, project) =>
        sum + project.populationCapacity *
        project.completion / 100,
      0
    )
  };
}

export function advanceHousingProject(
  project: HousingProject,
  monthlyInvestment: number
): HousingProject {
  if (
    project.completion >= 100 ||
    monthlyInvestment <= 0 ||
    project.constructionCost <= 0
  ) {
    return { ...project };
  }

  const progress =
    (monthlyInvestment / project.constructionCost) * 100;

  return {
    ...project,
    completion: clamp(project.completion + progress)
  };
}

export function calculateHousingInvestment(
  shortage: number,
  costPerUnit: number,
  availableBudget: number
) {
  if (
    shortage <= 0 ||
    costPerUnit <= 0 ||
    availableBudget <= 0
  ) {
    return {
      possibleUnits: 0,
      remainingShortage: Math.max(0, shortage),
      remainingBudget: Math.max(0, availableBudget)
    };
  }

  const possibleUnits = Math.min(
    Math.floor(availableBudget / costPerUnit),
    shortage
  );

  return {
    possibleUnits,
    remainingShortage: shortage - possibleUnits,
    remainingBudget:
      availableBudget - possibleUnits * costPerUnit
  };
}

export function calculateRentChange(
  currentRent: number,
  demand: number,
  supply: number
): number {
  if (currentRent < 0 || demand < 0 || supply < 0) {
    return currentRent;
  }

  if (supply === 0) return currentRent * 1.05;

  const pressure = (demand - supply) / supply;

  return Number(
    Math.max(0, currentRent * (1 + pressure * 0.02))
      .toFixed(2)
  );
}
