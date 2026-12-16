
import type { MilitaryData } from "../types/game";

export interface MilitaryReadinessReport {
  personnelReadiness: number;
  equipmentReadiness: number;
  trainingReadiness: number;
  logisticsReadiness: number;
  overallReadiness: number;
}

export interface MilitaryBudgetReport {
  defenseBudget: number;
  personnelCost: number;
  equipmentCost: number;
  trainingCost: number;
  logisticsCost: number;
  remainingBudget: number;
}

export interface MilitaryStrengthReport {
  totalPersonnel: number;
  landPower: number;
  airPower: number;
  navalPower: number;
  overallPower: number;
  readiness: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

function validNumber(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

export function validateMilitaryData(
  military: MilitaryData
): string[] {
  const errors: string[] = [];

  const fields = [
    military.personnel,
    military.defenseBudget,
    military.airPower,
    military.navalPower,
    military.landPower,
    military.readiness
  ];

  if (!fields.every(validNumber)) {
    errors.push("توجد قيم عسكرية غير صالحة.");
  }

  if (military.readiness > 100) {
    errors.push("الجاهزية لا يمكن أن تتجاوز 100%.");
  }

  return errors;
}

export function calculateMilitaryReadiness(
  personnelReadiness: number,
  equipmentReadiness: number,
  trainingReadiness: number,
  logisticsReadiness: number
): MilitaryReadinessReport {
  const personnel = clamp(personnelReadiness);
  const equipment = clamp(equipmentReadiness);
  const training = clamp(trainingReadiness);
  const logistics = clamp(logisticsReadiness);

  const overallReadiness =
    personnel * 0.20 +
    equipment * 0.35 +
    training * 0.25 +
    logistics * 0.20;

  return {
    personnelReadiness: personnel,
    equipmentReadiness: equipment,
    trainingReadiness: training,
    logisticsReadiness: logistics,
    overallReadiness
  };
}

export function calculateMilitaryBudget(
  defenseBudget: number,
  personnelPercentage: number,
  equipmentPercentage: number,
  trainingPercentage: number,
  logisticsPercentage: number
): MilitaryBudgetReport {
  const inputs = [
    defenseBudget,
    personnelPercentage,
    equipmentPercentage,
    trainingPercentage,
    logisticsPercentage
  ];

  if (!inputs.every(validNumber)) {
    throw new Error("قيم الميزانية العسكرية غير صالحة.");
  }

  const totalPercentage =
    personnelPercentage +
    equipmentPercentage +
    trainingPercentage +
    logisticsPercentage;

  if (totalPercentage > 100) {
    throw new Error("مجموع نسب الميزانية يتجاوز 100%.");
  }

  const personnelCost =
    defenseBudget * personnelPercentage / 100;

  const equipmentCost =
    defenseBudget * equipmentPercentage / 100;

  const trainingCost =
    defenseBudget * trainingPercentage / 100;

  const logisticsCost =
    defenseBudget * logisticsPercentage / 100;

  return {
    defenseBudget,
    personnelCost,
    equipmentCost,
    trainingCost,
    logisticsCost,
    remainingBudget:
      defenseBudget -
      personnelCost -
      equipmentCost -
      trainingCost -
      logisticsCost
  };
}

export function calculateMilitaryStrength(
  military: MilitaryData
): MilitaryStrengthReport {
  const errors = validateMilitaryData(military);

  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  const overallPower =
    military.landPower * 0.40 +
    military.airPower * 0.35 +
    military.navalPower * 0.25;

  return {
    totalPersonnel: military.personnel,
    landPower: military.landPower,
    airPower: military.airPower,
    navalPower: military.navalPower,
    overallPower,
    readiness: military.readiness
  };
}
