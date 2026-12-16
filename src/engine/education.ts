
export interface EducationSystem {
  countryId: string;
  educationBudget: number;
  literacyRate: number;
  schoolEnrollment: number;
  universityEnrollment: number;
  teacherQuality: number;
  researchInvestment: number;
  universities: number;
  schools: number;
  studentPopulation: number;
}

export interface EducationReport {
  countryId: string;
  educationScore: number;
  literacyRate: number;
  enrollmentScore: number;
  researchScore: number;
  educationLevel: string;
  monthlyOperatingCost: number;
  estimatedGraduates: number;
}

export interface EducationChanges {
  educationBudgetChange: number;
  teacherQualityChange: number;
  researchInvestmentChange: number;
  schoolEnrollmentChange: number;
  universityEnrollmentChange: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function validateEducationSystem(
  system: EducationSystem
): boolean {
  return (
    system.countryId.trim().length > 0 &&
    system.educationBudget >= 0 &&
    system.literacyRate >= 0 &&
    system.literacyRate <= 100 &&
    system.schoolEnrollment >= 0 &&
    system.schoolEnrollment <= 100 &&
    system.universityEnrollment >= 0 &&
    system.universityEnrollment <= 100 &&
    system.teacherQuality >= 0 &&
    system.teacherQuality <= 100 &&
    system.researchInvestment >= 0 &&
    system.universities >= 0 &&
    system.schools >= 0 &&
    system.studentPopulation >= 0
  );
}

export function calculateEducationReport(
  system: EducationSystem
): EducationReport {
  const enrollmentScore = (
    clamp(system.schoolEnrollment) * 0.65 +
    clamp(system.universityEnrollment) * 0.35
  );

  const researchScore = clamp(
    (Math.log10(system.researchInvestment + 1) / 10) * 100
  );

  const educationScore = Number(
    (
      clamp(system.literacyRate) * 0.25 +
      enrollmentScore * 0.25 +
      clamp(system.teacherQuality) * 0.25 +
      researchScore * 0.25
    ).toFixed(2)
  );

  const educationLevel =
    educationScore >= 85 ? "نظام تعليمي متقدم جداً" :
    educationScore >= 70 ? "نظام تعليمي متقدم" :
    educationScore >= 50 ? "نظام تعليمي متوسط" :
    "نظام تعليمي ضعيف";

  const monthlyOperatingCost = Number(
    (system.educationBudget / 12).toFixed(2)
  );

  const estimatedGraduates = Math.floor(
    system.studentPopulation *
    (system.universityEnrollment / 100) *
    0.20
  );

  return {
    countryId: system.countryId,
    educationScore,
    literacyRate: system.literacyRate,
    enrollmentScore: Number(enrollmentScore.toFixed(2)),
    researchScore: Number(researchScore.toFixed(2)),
    educationLevel,
    monthlyOperatingCost,
    estimatedGraduates
  };
}

export function advanceEducationOneMonth(
  system: EducationSystem,
  changes: EducationChanges
): EducationSystem {
  return {
    ...system,
    educationBudget: Math.max(
      0,
      system.educationBudget + changes.educationBudgetChange
    ),
    teacherQuality: clamp(
      system.teacherQuality + changes.teacherQualityChange
    ),
    researchInvestment: Math.max(
      0,
      system.researchInvestment + changes.researchInvestmentChange
    ),
    schoolEnrollment: clamp(
      system.schoolEnrollment + changes.schoolEnrollmentChange
    ),
    universityEnrollment: clamp(
      system.universityEnrollment + changes.universityEnrollmentChange
    )
  };
}

export function estimateEducationImpact(
  system: EducationSystem
) {
  const report = calculateEducationReport(system);

  return {
    futureTechnologyGrowth:
      Number((report.researchScore * 0.04).toFixed(3)),
    futureProductivityGrowth:
      Number((report.educationScore * 0.02).toFixed(3)),
    workforceQualification:
      Number((system.teacherQuality * 0.5 +
      system.universityEnrollment * 0.5).toFixed(2))
  };
}
