
export type TourismType =
  | "cultural"
  | "historical"
  | "beach"
  | "medical"
  | "business"
  | "religious"
  | "nature"
  | "entertainment";

export interface TouristDestination {
  id: string;
  name: string;
  type: TourismType;
  attractiveness: number;
  capacity: number;
  annualVisitors: number;
  averageSpending: number;
  infrastructureQuality: number;
}

export interface TourismSystem {
  countryId: string;
  annualTourists: number;
  tourismBudget: number;
  hotelRooms: number;
  internationalConnectivity: number;
  safetyLevel: number;
  destinations: TouristDestination[];
}

export interface TourismReport {
  countryId: string;
  totalDestinations: number;
  annualVisitors: number;
  tourismRevenue: number;
  averageAttractiveness: number;
  tourismEmployment: number;
  hotelOccupancy: number;
  tourismScore: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function validateDestination(
  destination: TouristDestination
): boolean {
  return (
    destination.id.trim().length > 0 &&
    destination.name.trim().length > 0 &&
    destination.attractiveness >= 0 &&
    destination.attractiveness <= 100 &&
    destination.capacity >= 0 &&
    destination.annualVisitors >= 0 &&
    destination.averageSpending >= 0 &&
    destination.infrastructureQuality >= 0 &&
    destination.infrastructureQuality <= 100
  );
}

export function calculateTourismReport(
  system: TourismSystem
): TourismReport {
  const destinations = system.destinations.filter(
    validateDestination
  );

  const annualVisitors = destinations.reduce(
    (sum, destination) =>
      sum + destination.annualVisitors,
    0
  );

  const tourismRevenue = destinations.reduce(
    (sum, destination) =>
      sum +
      destination.annualVisitors *
      destination.averageSpending,
    0
  );

  const averageAttractiveness =
    destinations.length > 0
      ? destinations.reduce(
          (sum, destination) =>
            sum + destination.attractiveness,
          0
        ) / destinations.length
      : 0;

  const totalCapacity = destinations.reduce(
    (sum, destination) =>
      sum + destination.capacity,
    0
  );

  const hotelOccupancy =
    system.hotelRooms > 0
      ? clamp(
          (annualVisitors /
            (system.hotelRooms * 365)) * 100
        )
      : 0;

  const tourismScore = Number(
    (
      averageAttractiveness * 0.30 +
      clamp(system.internationalConnectivity) * 0.20 +
      clamp(system.safetyLevel) * 0.25 +
      (
        destinations.length > 0
          ? destinations.reduce(
              (sum, destination) =>
                sum + destination.infrastructureQuality,
              0
            ) / destinations.length
          : 0
      ) * 0.25
    ).toFixed(2)
  );

  return {
    countryId: system.countryId,
    totalDestinations: destinations.length,
    annualVisitors,
    tourismRevenue,
    averageAttractiveness: Number(
      averageAttractiveness.toFixed(2)
    ),
    tourismEmployment: Math.floor(
      annualVisitors * 0.08
    ),
    hotelOccupancy,
    tourismScore
  };
}

export function estimateTourismGrowth(
  currentVisitors: number,
  investment: number,
  safetyLevel: number,
  infrastructureQuality: number
): number {
  if (
    currentVisitors < 0 ||
    investment < 0
  ) {
    return 0;
  }

  const investmentEffect = Math.min(
    15,
    Math.log10(investment + 1) * 2
  );

  const attractivenessEffect =
    clamp(safetyLevel) * 0.04 +
    clamp(infrastructureQuality) * 0.03;

  const growthRate =
    investmentEffect + attractivenessEffect;

  return Math.floor(
    currentVisitors * (growthRate / 100)
  );
}

export function calculateTourismTax(
  tourismRevenue: number,
  taxRate: number
): number {
  if (tourismRevenue <= 0) return 0;

  return Number(
    (
      tourismRevenue *
      (clamp(taxRate) / 100)
    ).toFixed(2)
  );
}

export function compareTourismCountries(
  first: TourismReport,
  second: TourismReport
) {
  return {
    visitorDifference:
      first.annualVisitors - second.annualVisitors,
    revenueDifference:
      first.tourismRevenue - second.tourismRevenue,
    scoreDifference: Number(
      (
        first.tourismScore - second.tourismScore
      ).toFixed(2)
    )
  };
}
