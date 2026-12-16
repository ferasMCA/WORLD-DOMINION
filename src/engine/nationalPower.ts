
export interface NationalPowerInputs {
  gdp: number;
  militaryStrength: number;
  diplomaticInfluence: number;
  politicalStability: number;
  population: number;
  naturalResources: number;
  technology: number;
}

export interface NationalPowerResult {
  totalScore: number;
  globalRank: number;
  categoryScores: {
    economy: number;
    military: number;
    diplomacy: number;
    stability: number;
    population: number;
    resources: number;
    technology: number;
  };
  powerLevel: string;
}

const WEIGHTS = {
  economy: 0.25,
  military: 0.20,
  diplomacy: 0.12,
  stability: 0.10,
  population: 0.08,
  resources: 0.10,
  technology: 0.15
};

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

function logarithmicScore(value: number, reference: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;

  return clamp(
    (Math.log10(value + 1) / Math.log10(reference + 1)) * 100
  );
}

export function calculateNationalPower(
  input: NationalPowerInputs
): NationalPowerResult {
  const categoryScores = {
    economy: logarithmicScore(input.gdp, 30000000000000),
    military: clamp(input.militaryStrength),
    diplomacy: clamp(input.diplomaticInfluence),
    stability: clamp(input.politicalStability),
    population: logarithmicScore(input.population, 1500000000),
    resources: clamp(input.naturalResources),
    technology: clamp(input.technology)
  };

  const totalScore = Number(
    Object.entries(WEIGHTS)
      .reduce((total, [category, weight]) => {
        const score =
          categoryScores[category as keyof typeof categoryScores];

        return total + score * weight;
      }, 0)
      .toFixed(2)
  );

  let powerLevel = "محدودة";

  if (totalScore >= 85) powerLevel = "قوة عظمى";
  else if (totalScore >= 70) powerLevel = "قوة كبرى";
  else if (totalScore >= 55) powerLevel = "قوة إقليمية";
  else if (totalScore >= 35) powerLevel = "قوة متوسطة";

  return {
    totalScore,
    globalRank: 0,
    categoryScores,
    powerLevel
  };
}

export function rankCountriesByPower<
  T extends { id: string; name: string }
>(
  countries: Array<{
    country: T;
    power: NationalPowerResult;
  }>
): Array<{
  country: T;
  power: NationalPowerResult;
}> {
  return [...countries]
    .sort((a, b) => b.power.totalScore - a.power.totalScore)
    .map((entry, index) => ({
      ...entry,
      power: {
        ...entry.power,
        globalRank: index + 1
      }
    }));
}
