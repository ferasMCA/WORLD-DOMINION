
import type { Country } from "../types/game";

export type WorldEventCategory =
  | "economic"
  | "political"
  | "social"
  | "natural"
  | "diplomatic"
  | "scientific";

export interface EventImpact {
  gdpGrowth?: number;
  inflation?: number;
  unemployment?: number;
  stability?: number;
  populationGrowth?: number;
  internationalRelations?: number;
}

export interface WorldEvent {
  id: string;
  title: string;
  description: string;
  category: WorldEventCategory;
  probability: number;
  durationMonths: number;
  impact: EventImpact;
  affectedCountries?: string[];
}

export interface EventResult {
  event: WorldEvent;
  countryId: string;
  appliedImpact: EventImpact;
}

export interface EventGenerationOptions {
  random?: () => number;
  countryId?: string;
  maxEvents?: number;
}

const clamp = (
  value: number,
  minimum: number,
  maximum: number
): number => Math.min(maximum, Math.max(minimum, value));

export const WORLD_EVENTS: WorldEvent[] = [
  {
    id: "global_recession",
    title: "ركود اقتصادي عالمي",
    description: "تباطؤ التجارة والاستثمار في الأسواق العالمية.",
    category: "economic",
    probability: 0.08,
    durationMonths: 12,
    impact: {
      gdpGrowth: -1.5,
      unemployment: 1.2,
      stability: -2,
      internationalRelations: -1
    }
  },
  {
    id: "technology_breakthrough",
    title: "اختراق تكنولوجي",
    description: "ظهور تقنية جديدة ترفع الإنتاجية.",
    category: "scientific",
    probability: 0.06,
    durationMonths: 24,
    impact: {
      gdpGrowth: 1.2,
      unemployment: -0.3,
      stability: 1
    }
  },
  {
    id: "social_protests",
    title: "احتجاجات اجتماعية",
    description: "موجة احتجاجات بسبب مطالب اجتماعية واقتصادية.",
    category: "social",
    probability: 0.07,
    durationMonths: 3,
    impact: {
      stability: -5,
      unemployment: 0.4
    }
  },
  {
    id: "trade_agreement",
    title: "اتفاقية تجارية جديدة",
    description: "تحسن فرص التبادل التجاري بين الدول.",
    category: "diplomatic",
    probability: 0.09,
    durationMonths: 18,
    impact: {
      gdpGrowth: 0.7,
      inflation: -0.2,
      internationalRelations: 3
    }
  },
  {
    id: "natural_disaster",
    title: "كارثة طبيعية",
    description: "كارثة تؤثر على البنية التحتية والنشاط الاقتصادي.",
    category: "natural",
    probability: 0.05,
    durationMonths: 6,
    impact: {
      gdpGrowth: -0.8,
      inflation: 0.5,
      stability: -1
    }
  },
  {
    id: "energy_discovery",
    title: "اكتشاف مصدر طاقة جديد",
    description: "اكتشاف مورد طاقة يعزز الإمكانات الاقتصادية.",
    category: "economic",
    probability: 0.035,
    durationMonths: 36,
    impact: {
      gdpGrowth: 1,
      inflation: -0.3,
      stability: 1
    }
  }
];

export function generateWorldEvents(
  events: WorldEvent[] = WORLD_EVENTS,
  options: EventGenerationOptions = {}
): WorldEvent[] {
  const random = options.random ?? Math.random;
  const maxEvents = options.maxEvents ?? 3;

  if (maxEvents <= 0) return [];

  const eligibleEvents = events.filter((event) => {
    if (options.countryId && event.affectedCountries) {
      return event.affectedCountries.includes(options.countryId);
    }

    return true;
  });

  const generated: WorldEvent[] = [];

  for (const event of eligibleEvents) {
    if (generated.length >= maxEvents) break;

    const chance = clamp(event.probability, 0, 1);

    if (random() < chance) {
      generated.push(event);
    }
  }

  return generated;
}

export function applyEventImpact(
  country: Country,
  impact: EventImpact
): Country {
  const economic = country.economy as Country["economy"] & {
    gdpGrowth?: number;
    inflation?: number;
    unemployment?: number;
  };

  const updatedCountry = {
    ...country,
    economy: {
      ...economic,
      gdpGrowth: clamp(
        (economic.gdpGrowth ?? 0) + (impact.gdpGrowth ?? 0),
        -100,
        100
      ),
      inflation: clamp(
        (economic.inflation ?? 0) + (impact.inflation ?? 0),
        -50,
        500
      ),
      unemployment: clamp(
        (economic.unemployment ?? 0) + (impact.unemployment ?? 0),
        0,
        100
      )
    }
  };

  return updatedCountry;
}

export function processCountryEvents(
  country: Country,
  events: WorldEvent[]
): {
  country: Country;
  results: EventResult[];
} {
  let updatedCountry = country;
  const results: EventResult[] = [];

  for (const event of events) {
    if (
      event.affectedCountries &&
      !event.affectedCountries.includes(country.id)
    ) {
      continue;
    }

    updatedCountry = applyEventImpact(updatedCountry, event.impact);

    results.push({
      event,
      countryId: country.id,
      appliedImpact: { ...event.impact }
    });
  }

  return {
    country: updatedCountry,
    results
  };
}

export function getEventsByCategory(
  events: WorldEvent[],
  category: WorldEventCategory
): WorldEvent[] {
  return events.filter((event) => event.category === category);
}
