
export interface Hospital {
  id: string;
  name: string;
  beds: number;
  doctors: number;
  nurses: number;
  equipmentQuality: number;
  operatingCost: number;
  patientsPerMonth: number;
}

export interface HealthcareSystem {
  countryId: string;
  population: number;
  healthcareBudget: number;
  hospitals: Hospital[];
  vaccinationCoverage: number;
  diseasePrevention: number;
  averageLifeExpectancy: number;
  infantMortalityRate: number;
}

export interface HealthcareReport {
  countryId: string;
  totalHospitals: number;
  totalBeds: number;
  totalDoctors: number;
  totalNurses: number;
  hospitalBedCoverage: number;
  doctorCoverage: number;
  healthcareQuality: number;
  budgetBalance: number;
  estimatedPatientsPerMonth: number;
  averageLifeExpectancy: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function validateHealthcareSystem(
  system: HealthcareSystem
): boolean {
  return (
    system.countryId.length > 0 &&
    system.population > 0 &&
    system.healthcareBudget >= 0 &&
    system.vaccinationCoverage >= 0 &&
    system.vaccinationCoverage <= 100 &&
    system.diseasePrevention >= 0 &&
    system.diseasePrevention <= 100 &&
    system.hospitals.every(
      (hospital) =>
        hospital.beds >= 0 &&
        hospital.doctors >= 0 &&
        hospital.nurses >= 0 &&
        hospital.equipmentQuality >= 0 &&
        hospital.equipmentQuality <= 100 &&
        hospital.operatingCost >= 0 &&
        hospital.patientsPerMonth >= 0
    )
  );
}

export function calculateHealthcareReport(
  system: HealthcareSystem
): HealthcareReport {
  const hospitals = system.hospitals;

  const totalBeds = hospitals.reduce(
    (sum, hospital) => sum + hospital.beds,
    0
  );

  const totalDoctors = hospitals.reduce(
    (sum, hospital) => sum + hospital.doctors,
    0
  );

  const totalNurses = hospitals.reduce(
    (sum, hospital) => sum + hospital.nurses,
    0
  );

  const totalOperatingCost = hospitals.reduce(
    (sum, hospital) => sum + hospital.operatingCost,
    0
  );

  const estimatedPatientsPerMonth = hospitals.reduce(
    (sum, hospital) => sum + hospital.patientsPerMonth,
    0
  );

  const hospitalBedCoverage = Math.min(
    100,
    (totalBeds / system.population) * 1000
  );

  const doctorCoverage = Math.min(
    100,
    (totalDoctors / system.population) * 100000
  );

  const averageEquipmentQuality =
    hospitals.length > 0
      ? hospitals.reduce(
          (sum, hospital) => sum + hospital.equipmentQuality,
          0
        ) / hospitals.length
      : 0;

  const healthcareQuality = Number(
    (
      clamp(hospitalBedCoverage * 10) * 0.15 +
      clamp(doctorCoverage * 10) * 0.20 +
      averageEquipmentQuality * 0.20 +
      system.vaccinationCoverage * 0.20 +
      system.diseasePrevention * 0.15 +
      clamp(system.averageLifeExpectancy) * 0.10
    ).toFixed(2)
  );

  return {
    countryId: system.countryId,
    totalHospitals: hospitals.length,
    totalBeds,
    totalDoctors,
    totalNurses,
    hospitalBedCoverage: Number(hospitalBedCoverage.toFixed(2)),
    doctorCoverage: Number(doctorCoverage.toFixed(2)),
    healthcareQuality,
    budgetBalance: system.healthcareBudget - totalOperatingCost,
    estimatedPatientsPerMonth,
    averageLifeExpectancy: system.averageLifeExpectancy
  };
}

export function calculateHealthcareInvestment(
  budget: number,
  hospitalCost: number,
  doctorTrainingCost: number
) {
  if (budget < 0 || hospitalCost <= 0 || doctorTrainingCost <= 0) {
    return {
      possibleHospitals: 0,
      possibleDoctorTraining: 0,
      remainingBudget: Math.max(0, budget)
    };
  }

  const possibleHospitals = Math.floor(budget / hospitalCost);
  const remainingAfterHospitals =
    budget - possibleHospitals * hospitalCost;

  const possibleDoctorTraining = Math.floor(
    remainingAfterHospitals / doctorTrainingCost
  );

  return {
    possibleHospitals,
    possibleDoctorTraining,
    remainingBudget:
      remainingAfterHospitals -
      possibleDoctorTraining * doctorTrainingCost
  };
}

export function estimateHealthcareImprovements(
  investment: number,
  population: number
) {
  if (investment <= 0 || population <= 0) {
    return {
      additionalBeds: 0,
      additionalDoctors: 0
    };
  }

  return {
    additionalBeds: Math.floor(investment / 100000),
    additionalDoctors: Math.floor(investment / 500000)
  };
}
