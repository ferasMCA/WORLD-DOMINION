
export interface SocialDevelopmentData {
  countryId: string;
  healthcareQuality: number;
  educationQuality: number;
  housingQuality: number;
  publicServices: number;
  infrastructure: number;
  povertyRate: number;
  unemploymentRate: number;
  incomePerCapita: number;
  lifeExpectancy: number;
  literacyRate: number;
}

export interface SocialDevelopmentReport {
  countryId: string;
  qualityOfLife: number;
  humanDevelopment: number;
  socialStability: number;
  povertyLevel: string;
  developmentLevel: string;
  strengths: string[];
  weaknesses: string[];
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

function scoreIncome(income: number): number {
  if (!Number.isFinite(income) || income <= 0) return 0;

  return clamp(
    (Math.log10(income + 1) / Math.log10(100000 + 1)) * 100
  );
}

function scoreLifeExpectancy(years: number): number {
  return clamp(((years - 40) / 45) * 100);
}

export function calculateSocialDevelopment(
  data: SocialDevelopmentData
): SocialDevelopmentReport {
  const healthcare = clamp(data.healthcareQuality);
  const education = clamp(data.educationQuality);
  const housing = clamp(data.housingQuality);
  const services = clamp(data.publicServices);
  const infrastructure = clamp(data.infrastructure);
  const poverty = clamp(data.povertyRate);
  const unemployment = clamp(data.unemploymentRate);
  const literacy = clamp(data.literacyRate);

  const qualityOfLife = Number(
    (
      healthcare * 0.20 +
      education * 0.20 +
      housing * 0.15 +
      services * 0.15 +
      infrastructure * 0.15 +
      (100 - poverty) * 0.15
    ).toFixed(2)
  );

  const humanDevelopment = Number(
    (
      scoreIncome(data.incomePerCapita) * 0.30 +
      scoreLifeExpectancy(data.lifeExpectancy) * 0.35 +
      literacy * 0.35
    ).toFixed(2)
  );

  const socialStability = Number(
    (
      qualityOfLife * 0.45 +
      (100 - poverty) * 0.30 +
      (100 - unemployment) * 0.25
    ).toFixed(2)
  );

  const povertyLevel =
    poverty >= 40 ? "مرتفع جداً" :
    poverty >= 25 ? "مرتفع" :
    poverty >= 10 ? "متوسط" :
    "منخفض";

  const developmentLevel =
    humanDevelopment >= 85 ? "تنمية مرتفعة جداً" :
    humanDevelopment >= 70 ? "تنمية مرتفعة" :
    humanDevelopment >= 50 ? "تنمية متوسطة" :
    "تنمية منخفضة";

  const indicators: Array<[string, number]> = [
    ["الرعاية الصحية", healthcare],
    ["التعليم", education],
    ["السكن", housing],
    ["الخدمات العامة", services],
    ["البنية التحتية", infrastructure],
    ["محو الأمية", literacy]
  ];

  return {
    countryId: data.countryId,
    qualityOfLife,
    humanDevelopment,
    socialStability,
    povertyLevel,
    developmentLevel,
    strengths: indicators
      .filter(([, score]) => score >= 80)
      .map(([name]) => name),
    weaknesses: indicators
      .filter(([, score]) => score < 50)
      .map(([name]) => name)
  };
}

export function compareSocialDevelopment(
  first: SocialDevelopmentReport,
  second: SocialDevelopmentReport
) {
  return {
    qualityOfLifeDifference: Number(
      (first.qualityOfLife - second.qualityOfLife).toFixed(2)
    ),
    humanDevelopmentDifference: Number(
      (first.humanDevelopment - second.humanDevelopment).toFixed(2)
    ),
    socialStabilityDifference: Number(
      (first.socialStability - second.socialStability).toFixed(2)
    )
  };
}
