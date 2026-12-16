
export interface LaborMarket {
  workingAgePopulation: number;
  laborForce: number;
  employed: number;
  unemployed: number;
  averageMonthlyWage: number;
  minimumMonthlyWage: number;
  vacancies: number;
  laborProductivity: number;
  participationRate: number;
}

export interface LaborMarketChanges {
  newJobs: number;
  jobsLost: number;
  newWorkers: number;
  workersLeaving: number;
  wageGrowthRate: number;
  productivityGrowthRate: number;
}

export interface LaborMarketReport {
  unemploymentRate: number;
  employmentRate: number;
  participationRate: number;
  averageMonthlyWage: number;
  totalWages: number;
  laborProductivity: number;
  vacancies: number;
}

function validateMarket(market: LaborMarket): void {
  const values = [
    market.workingAgePopulation,
    market.laborForce,
    market.employed,
    market.unemployed,
    market.averageMonthlyWage,
    market.minimumMonthlyWage,
    market.vacancies,
    market.laborProductivity
  ];

  if (!values.every(Number.isFinite) || values.some(v => v < 0)) {
    throw new Error("Invalid labor market values.");
  }

  if (
    market.employed > market.laborForce ||
    market.unemployed > market.laborForce ||
    market.employed + market.unemployed !== market.laborForce ||
    market.laborForce > market.workingAgePopulation
  ) {
    throw new Error("Inconsistent labor market population.");
  }
}

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.min(max, Math.max(min, value));

export function calculateUnemploymentRate(
  employed: number,
  unemployed: number
): number {
  const laborForce = employed + unemployed;

  if (laborForce === 0) return 0;

  return (unemployed / laborForce) * 100;
}

export function calculateEmploymentRate(
  employed: number,
  workingAgePopulation: number
): number {
  if (workingAgePopulation <= 0) return 0;

  return (employed / workingAgePopulation) * 100;
}

export function calculateLaborReport(
  market: LaborMarket
): LaborMarketReport {
  validateMarket(market);

  return {
    unemploymentRate: calculateUnemploymentRate(
      market.employed,
      market.unemployed
    ),
    employmentRate: calculateEmploymentRate(
      market.employed,
      market.workingAgePopulation
    ),
    participationRate:
      market.workingAgePopulation > 0
        ? (market.laborForce / market.workingAgePopulation) * 100
        : 0,
    averageMonthlyWage: market.averageMonthlyWage,
    totalWages:
      market.employed * market.averageMonthlyWage,
    laborProductivity: market.laborProductivity,
    vacancies: market.vacancies
  };
}

export function simulateLaborMarketMonth(
  market: LaborMarket,
  changes: LaborMarketChanges
): LaborMarket {
  validateMarket(market);

  const changeValues = Object.values(changes);

  if (!changeValues.every(Number.isFinite)) {
    throw new Error("Labor market changes must be finite.");
  }

  const workingAgePopulation =
    market.workingAgePopulation +
    changes.newWorkers -
    changes.workersLeaving;

  if (workingAgePopulation < 0) {
    throw new Error("Working-age population cannot be negative.");
  }

  const laborForce = clamp(
    market.laborForce +
      changes.newWorkers -
      changes.workersLeaving,
    0,
    workingAgePopulation
  );

  const employed = clamp(
    market.employed +
      changes.newJobs -
      changes.jobsLost,
    0,
    laborForce
  );

  const unemployed = laborForce - employed;

  const averageMonthlyWage = Math.max(
    market.minimumMonthlyWage,
    market.averageMonthlyWage *
      (1 + changes.wageGrowthRate / 100)
  );

  const laborProductivity = Math.max(
    0,
    market.laborProductivity *
      (1 + changes.productivityGrowthRate / 100)
  );

  const vacancies = Math.max(
    0,
    market.vacancies +
      changes.newJobs -
      Math.max(0, changes.newJobs - changes.jobsLost)
  );

  return {
    ...market,
    workingAgePopulation,
    laborForce,
    employed,
    unemployed,
    averageMonthlyWage,
    laborProductivity,
    vacancies,
    participationRate:
      workingAgePopulation > 0
        ? (laborForce / workingAgePopulation) * 100
        : 0
  };
}

export function calculateWageBill(
  employed: number,
  averageMonthlyWage: number
): number {
  if (
    !Number.isFinite(employed) ||
    !Number.isFinite(averageMonthlyWage) ||
    employed < 0 ||
    averageMonthlyWage < 0
  ) {
    throw new Error("Invalid wage calculation inputs.");
  }

  return employed * averageMonthlyWage;
}
