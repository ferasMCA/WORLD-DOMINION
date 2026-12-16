
export type Hospital = {
  id: string;
  name: string;
  region: string;
  beds: number;
  doctors: number;
  nurses: number;
  equipmentLevel: number;
  occupancyRate: number;
  annualOperatingCost: number;
};

export type HealthSystem = {
  population: number;
  annualBudget: number;
  hospitals: Hospital[];
  healthcareCoverage: number;
  vaccinationRate: number;
  diseasePrevalence: number;
  lifeExpectancy: number;
  infantMortalityRate: number;
  publicHealthEfficiency: number;
};

export type HealthReport = {
  totalHospitals: number;
  totalBeds: number;
  totalDoctors: number;
  totalNurses: number;
  bedsPerThousandPeople: number;
  doctorsPerThousandPeople: number;
  hospitalOccupancyRate: number;
  healthcareCoverage: number;
  vaccinationRate: number;
  estimatedAnnualCost: number;
  budgetBalance: number;
  healthIndex: number;
};

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

const safeDivide = (a: number, b: number): number =>
  b > 0 ? a / b : 0;

export function validateHealthSystem(
  system: HealthSystem
): string[] {
  const errors: string[] = [];

  if (system.population <= 0) {
    errors.push("Population must be greater than zero.");
  }

  if (system.annualBudget < 0) {
    errors.push("Health budget cannot be negative.");
  }

  if (system.healthcareCoverage < 0 || system.healthcareCoverage > 100) {
    errors.push("Healthcare coverage must be between 0 and 100.");
  }

  if (system.vaccinationRate < 0 || system.vaccinationRate > 100) {
    errors.push("Vaccination rate must be between 0 and 100.");
  }

  if (system.lifeExpectancy < 0) {
    errors.push("Life expectancy cannot be negative.");
  }

  for (const hospital of system.hospitals) {
    if (hospital.beds < 0 || hospital.doctors < 0 || hospital.nurses < 0) {
      errors.push(`Invalid staff or bed count in ${hospital.name}.`);
    }

    if (hospital.occupancyRate < 0 || hospital.occupancyRate > 100) {
      errors.push(`Invalid occupancy rate in ${hospital.name}.`);
    }

    if (hospital.equipmentLevel < 0 || hospital.equipmentLevel > 100) {
      errors.push(`Invalid equipment level in ${hospital.name}.`);
    }
  }

  return errors;
}

export function calculateHealthReport(
  system: HealthSystem
): HealthReport {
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

  const totalOccupiedBeds = hospitals.reduce(
    (sum, hospital) =>
      sum + hospital.beds * hospital.occupancyRate / 100,
    0
  );

  const totalOperatingCost = hospitals.reduce(
    (sum, hospital) => sum + hospital.annualOperatingCost,
    0
  );

  const hospitalOccupancyRate =
    totalBeds > 0
      ? totalOccupiedBeds / totalBeds * 100
      : 0;

  const bedsPerThousandPeople =
    safeDivide(totalBeds * 1000, system.population);

  const doctorsPerThousandPeople =
    safeDivide(totalDoctors * 1000, system.population);

  const estimatedAnnualCost =
    totalOperatingCost + system.annualBudget;

  const budgetBalance =
    system.annualBudget - totalOperatingCost;

  const bedScore = clamp(bedsPerThousandPeople * 12, 0, 100);
  const doctorScore = clamp(doctorsPerThousandPeople * 20, 0, 100);

  const healthIndex = clamp(
    bedScore * 0.15 +
    doctorScore * 0.20 +
    system.healthcareCoverage * 0.20 +
    system.vaccinationRate * 0.15 +
    system.publicHealthEfficiency * 0.15 +
    system.lifeExpectancy * 0.15,
    0,
    100
  );

  return {
    totalHospitals: hospitals.length,
    totalBeds,
    totalDoctors,
    totalNurses,
    bedsPerThousandPeople,
    doctorsPerThousandPeople,
    hospitalOccupancyRate,
    healthcareCoverage: system.healthcareCoverage,
    vaccinationRate: system.vaccinationRate,
    estimatedAnnualCost,
    budgetBalance,
    healthIndex
  };
}

export function updateHealthcareCoverage(
  currentCoverage: number,
  investment: number,
  population: number
): number {
  if (investment <= 0 || population <= 0) {
    return clamp(currentCoverage, 0, 100);
  }

  const improvement = investment / population * 100;

  return clamp(
    currentCoverage + improvement,
    0,
    100
  );
}

export function updateVaccinationRate(
  currentRate: number,
  campaignInvestment: number,
  population: number
): number {
  if (campaignInvestment <= 0 || population <= 0) {
    return clamp(currentRate, 0, 100);
  }

  const improvement =
    campaignInvestment / population * 80;

  return clamp(
    currentRate + improvement,
    0,
    100
  );
}

export function calculateHospitalStaffShortage(
  hospital: Hospital
): {
  missingDoctors: number;
  missingNurses: number;
} {
  const recommendedDoctors = Math.ceil(hospital.beds / 5);
  const recommendedNurses = Math.ceil(hospital.beds / 3);

  return {
    missingDoctors: Math.max(
      0,
      recommendedDoctors - hospital.doctors
    ),
    missingNurses: Math.max(
      0,
      recommendedNurses - hospital.nurses
    )
  };
}

export function upgradeHospital(
  hospital: Hospital,
  investment: number
): Hospital {
  if (investment <= 0) {
    return { ...hospital };
  }

  const equipmentIncrease = investment / 1_000_000;

  return {
    ...hospital,
    equipmentLevel: clamp(
      hospital.equipmentLevel + equipmentIncrease,
      0,
      100
    )
  };
}

export function simulateHealthMonth(
  system: HealthSystem,
  monthlyInvestment: number
): HealthSystem {
  const investment = Math.max(0, monthlyInvestment);

  const coverageGain = Math.min(
    0.5,
    investment / Math.max(system.population, 1) * 100
  );

  const vaccinationGain = Math.min(
    0.7,
    investment / Math.max(system.population, 1) * 120
  );

  const efficiencyGain = Math.min(
    0.2,
    investment / 100_000_000
  );

  return {
    ...system,
    healthcareCoverage: clamp(
      system.healthcareCoverage + coverageGain,
      0,
      100
    ),
    vaccinationRate: clamp(
      system.vaccinationRate + vaccinationGain,
      0,
      100
    ),
    publicHealthEfficiency: clamp(
      system.publicHealthEfficiency + efficiencyGain,
      0,
      100
    )
  };
}
