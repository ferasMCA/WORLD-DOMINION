
export type GovernmentType =
  | "Democracy"
  | "Monarchy"
  | "Republic"
  | "Federal Republic"
  | "One-Party State"
  | "Military Government";

export type DiplomaticStatus =
  | "Allied"
  | "Friendly"
  | "Neutral"
  | "Tense"
  | "Hostile";

export interface EconomicData {
  gdp: number;
  gdpGrowth: number;
  inflation: number;
  unemployment: number;
  governmentRevenue: number;
  governmentExpenditure: number;
  publicDebt: number;
  exports: number;
  imports: number;
  foreignReserves: number;
  currency: string;
}

export interface MilitaryData {
  personnel: number;
  defenseBudget: number;
  airPower: number;
  navalPower: number;
  landPower: number;
  readiness: number;
}

export interface PopulationData {
  total: number;
  annualGrowth: number;
  urbanization: number;
  lifeExpectancy: number;
  literacyRate: number;
}

export interface ResourceData {
  oil: number;
  naturalGas: number;
  coal: number;
  uranium: number;
  iron: number;
  gold: number;
  agriculturalLand: number;
  freshwater: number;
}

export interface Country {
  id: string;
  name: string;
  officialName: string;
  flag: string;
  capital: string;
  continent: string;
  government: GovernmentType;
  leader: string;

  economic: EconomicData;
  military: MilitaryData;
  population: PopulationData;
  resources: ResourceData;

  stability: number;
  internationalInfluence: number;
  technologyLevel: number;
  happiness: number;
}

export interface DiplomaticRelation {
  countryId: string;
  status: DiplomaticStatus;
  relationship: number;
  tradeAgreement: boolean;
  alliance: boolean;
  sanctions: boolean;
}

export interface GameDate {
  month: number;
  year: number;
  turn: number;
}

export interface GameState {
  selectedCountryId: string | null;
  date: GameDate;
  isStarted: boolean;
  countries: Country[];
  relations: DiplomaticRelation[];
}
