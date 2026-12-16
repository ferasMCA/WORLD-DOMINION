
import type { PopulationData } from "../types/game";

export interface PopulationSimulationInput {
  population: PopulationData;
  monthlyNetMigration?: number;
  annualUrbanizationChange?: number;
  annualLiteracyChange?: number;
  annualLifeExpectancyChange?: number;
}

export interface PopulationReport {
  previousPopulation: number;
  currentPopulation: number;
  naturalPopulationChange: number;
  netMigration: number;
  totalPopulationChange: number;
  urbanPopulation: number;
  ruralPopulation: number;
}

export interface PopulationSimulationResult {
  population: PopulationData;
  report: PopulationReport;
}

const MONTHS_PER_YEAR = 12;

function safeNumber(value: number): number {
  return Number.isFinite(value) ? value : 0;
}

function clamp(
  value: number,
  minimum: number,
  maximum: number
): number {
  return Math.min(maximum, Math.max(minimum, value));
}

function monthlyRate(annualRate: number): number {
  return Math.pow(1 + annualRate / 100, 1 / 12) - 1;
}

export function validatePopulation(
  population: PopulationData
): string[] {
  const errors: string[] = [];

  if (!Number.isFinite(population.total) || population.total < 0) {
    errors.push("عدد السكان غير صالح.");
  }

  if (
    !Number.isFinite(population.annualGrowth) ||
    population.annualGrowth < -100
  ) {
    errors.push("معدل النمو السكاني غير صالح.");
  }

  if (
    !Number.isFinite(population.urbanization) ||
    population.urbanization < 0 ||
    population.urbanization > 100
  ) {
    errors.push("نسبة التحضر يجب أن تكون بين 0 و100.");
  }

  if (
    !Number.isFinite(population.lifeExpectancy) ||
    population.lifeExpectancy < 0
  ) {
    errors.push("متوسط العمر المتوقع غير صالح.");
  }

  if (
    !Number.isFinite(population.literacyRate) ||
    population.literacyRate < 0 ||
    population.literacyRate > 100
  ) {
    errors.push("نسبة الإلمام بالقراءة والكتابة غير صالحة.");
  }

  return errors;
}

export function simulatePopulationMonth(
  input: PopulationSimulationInput
): PopulationSimulationResult {
  const errors = validatePopulation(input.population);

  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  const previous = input.population;
  const next = { ...previous };

  const migration = safeNumber(input.monthlyNetMigration);

  const growth = monthlyRate(previous.annualGrowth);

  const naturalChange = previous.total * growth;

  const currentTotal = Math.max(
    0,
    previous.total + naturalChange + migration
  );

  next.total = currentTotal;

  next.urbanization = clamp(
    previous.urbanization +
      safeNumber(input.annualUrbanizationChange) / MONTHS_PER_YEAR,
    0,
    100
  );

  next.literacyRate = clamp(
    previous.literacyRate +
      safeNumber(input.annualLiteracyChange) / MONTHS_PER_YEAR,
    0,
    100
  );

  next.lifeExpectancy = Math.max(
    0,
    previous.lifeExpectancy +
      safeNumber(input.annualLifeExpectancyChange) /
        MONTHS_PER_YEAR
  );

  const urbanPopulation =
    currentTotal * (next.urbanization / 100);

  const ruralPopulation = currentTotal - urbanPopulation;

  return {
    population: next,
    report: {
      previousPopulation: previous.total,
      currentPopulation: currentTotal,
      naturalPopulationChange: naturalChange,
      netMigration: migration,
      totalPopulationChange: currentTotal - previous.total,
      urbanPopulation,
      ruralPopulation
    }
  };
}
