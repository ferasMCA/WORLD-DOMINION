
export type CountryRegion =
  | "Africa"
  | "Asia"
  | "Europe"
  | "North America"
  | "South America"
  | "Oceania";

export type CountryProfile = {
  id: string;
  name: string;
  officialName: string;
  capital: string;
  region: CountryRegion;
  population: number;
  area: number;
  gdp: number;
  currency: string;
  currencyCode: string;
  government: string;
  independenceYear?: number;
  flag: string;
  developmentIndex: number;
  stability: number;
};

export const COUNTRIES: CountryProfile[] = [
  {
    id: "DZA",
    name: "Algeria",
    officialName: "People's Democratic Republic of Algeria",
    capital: "Algiers",
    region: "Africa",
    population: 47000000,
    area: 2381741,
    gdp: 267000000000,
    currency: "Algerian Dinar",
    currencyCode: "DZD",
    government: "Presidential Republic",
    independenceYear: 1962,
    flag: "🇩🇿",
    developmentIndex: 0.745,
    stability: 65
  },
  {
    id: "USA",
    name: "United States",
    officialName: "United States of America",
    capital: "Washington, D.C.",
    region: "North America",
    population: 347000000,
    area: 9833517,
    gdp: 29167000000000,
    currency: "US Dollar",
    currencyCode: "USD",
    government: "Federal Presidential Republic",
    independenceYear: 1776,
    flag: "🇺🇸",
    developmentIndex: 0.938,
    stability: 85
  },
  {
    id: "CHN",
    name: "China",
    officialName: "People's Republic of China",
    capital: "Beijing",
    region: "Asia",
    population: 1410000000,
    area: 9596961,
    gdp: 18700000000000,
    currency: "Chinese Yuan",
    currencyCode: "CNY",
    government: "One-Party Socialist Republic",
    independenceYear: 1949,
    flag: "🇨🇳",
    developmentIndex: 0.797,
    stability: 85
  },
  {
    id: "IND",
    name: "India",
    officialName: "Republic of India",
    capital: "New Delhi",
    region: "Asia",
    population: 1460000000,
    area: 3287263,
    gdp: 3930000000000,
    currency: "Indian Rupee",
    currencyCode: "INR",
    government: "Federal Parliamentary Republic",
    independenceYear: 1947,
    flag: "🇮🇳",
    developmentIndex: 0.685,
    stability: 65
  },
  {
    id: "RUS",
    name: "Russia",
    officialName: "Russian Federation",
    capital: "Moscow",
    region: "Europe",
    population: 144000000,
    area: 17098246,
    gdp: 2170000000000,
    currency: "Russian Ruble",
    currencyCode: "RUB",
    government: "Federal Semi-Presidential Republic",
    independenceYear: 1991,
    flag: "🇷🇺",
    developmentIndex: 0.832,
    stability: 65
  },
  {
    id: "DEU",
    name: "Germany",
    officialName: "Federal Republic of Germany",
    capital: "Berlin",
    region: "Europe",
    population: 84000000,
    area: 357588,
    gdp: 4680000000000,
    currency: "Euro",
    currencyCode: "EUR",
    government: "Federal Parliamentary Republic",
    independenceYear: 1871,
    flag: "🇩🇪",
    developmentIndex: 0.950,
    stability: 90
  },
  {
    id: "FRA",
    name: "France",
    officialName: "French Republic",
    capital: "Paris",
    region: "Europe",
    population: 68000000,
    area: 643801,
    gdp: 3130000000000,
    currency: "Euro",
    currencyCode: "EUR",
    government: "Semi-Presidential Republic",
    independenceYear: 1792,
    flag: "🇫🇷",
    developmentIndex: 0.920,
    stability: 80
  },
  {
    id: "GBR",
    name: "United Kingdom",
    officialName: "United Kingdom of Great Britain and Northern Ireland",
    capital: "London",
    region: "Europe",
    population: 69000000,
    area: 243610,
    gdp: 3640000000000,
    currency: "Pound Sterling",
    currencyCode: "GBP",
    government: "Constitutional Monarchy",
    independenceYear: 1707,
    flag: "🇬🇧",
    developmentIndex: 0.946,
    stability: 85
  },
  {
    id: "JPN",
    name: "Japan",
    officialName: "Japan",
    capital: "Tokyo",
    region: "Asia",
    population: 123000000,
    area: 377975,
    gdp: 4020000000000,
    currency: "Japanese Yen",
    currencyCode: "JPY",
    government: "Constitutional Monarchy",
    flag: "🇯🇵",
    developmentIndex: 0.925,
    stability: 90
  },
  {
    id: "BRA",
    name: "Brazil",
    officialName: "Federative Republic of Brazil",
    capital: "Brasilia",
    region: "South America",
    population: 212000000,
    area: 8515767,
    gdp: 2170000000000,
    currency: "Brazilian Real",
    currencyCode: "BRL",
    government: "Federal Presidential Republic",
    independenceYear: 1822,
    flag: "🇧🇷",
    developmentIndex: 0.786,
    stability: 65
  },
  {
    id: "SAU",
    name: "Saudi Arabia",
    officialName: "Kingdom of Saudi Arabia",
    capital: "Riyadh",
    region: "Asia",
    population: 34500000,
    area: 2149690,
    gdp: 1080000000000,
    currency: "Saudi Riyal",
    currencyCode: "SAR",
    government: "Absolute Monarchy",
    independenceYear: 1932,
    flag: "🇸🇦",
    developmentIndex: 0.875,
    stability: 80
  },
  {
    id: "EGY",
    name: "Egypt",
    officialName: "Arab Republic of Egypt",
    capital: "Cairo",
    region: "Africa",
    population: 116000000,
    area: 1002450,
    gdp: 389000000000,
    currency: "Egyptian Pound",
    currencyCode: "EGP",
    government: "Presidential Republic",
    independenceYear: 1922,
    flag: "🇪🇬",
    developmentIndex: 0.754,
    stability: 60
  },
  {
    id: "ZAF",
    name: "South Africa",
    officialName: "Republic of South Africa",
    capital: "Pretoria",
    region: "Africa",
    population: 64000000,
    area: 1221037,
    gdp: 403000000000,
    currency: "South African Rand",
    currencyCode: "ZAR",
    government: "Parliamentary Republic",
    independenceYear: 1910,
    flag: "🇿🇦",
    developmentIndex: 0.741,
    stability: 65
  },
  {
    id: "NGA",
    name: "Nigeria",
    officialName: "Federal Republic of Nigeria",
    capital: "Abuja",
    region: "Africa",
    population: 237000000,
    area: 923768,
    gdp: 188000000000,
    currency: "Naira",
    currencyCode: "NGN",
    government: "Federal Presidential Republic",
    independenceYear: 1960,
    flag: "🇳🇬",
    developmentIndex: 0.548,
    stability: 45
  },
  {
    id: "MAR",
    name: "Morocco",
    officialName: "Kingdom of Morocco",
    capital: "Rabat",
    region: "Africa",
    population: 38000000,
    area: 446550,
    gdp: 154000000000,
    currency: "Moroccan Dirham",
    currencyCode: "MAD",
    government: "Constitutional Monarchy",
    independenceYear: 1956,
    flag: "🇲🇦",
    developmentIndex: 0.710,
    stability: 70
  },
  {
    id: "TUR",
    name: "Turkey",
    officialName: "Republic of Türkiye",
    capital: "Ankara",
    region: "Asia",
    population: 87000000,
    area: 783562,
    gdp: 1320000000000,
    currency: "Turkish Lira",
    currencyCode: "TRY",
    government: "Presidential Republic",
    independenceYear: 1923,
    flag: "🇹🇷",
    developmentIndex: 0.853,
    stability: 65
  },
  {
    id: "ITA",
    name: "Italy",
    officialName: "Italian Republic",
    capital: "Rome",
    region: "Europe",
    population: 59000000,
    area: 301340,
    gdp: 2370000000000,
    currency: "Euro",
    currencyCode: "EUR",
    government: "Parliamentary Republic",
    independenceYear: 1861,
    flag: "🇮🇹",
    developmentIndex: 0.915,
    stability: 85
  },
  {
    id: "ESP",
    name: "Spain",
    officialName: "Kingdom of Spain",
    capital: "Madrid",
    region: "Europe",
    population: 49000000,
    area: 505990,
    gdp: 1720000000000,
    currency: "Euro",
    currencyCode: "EUR",
    government: "Constitutional Monarchy",
    independenceYear: 1479,
    flag: "🇪🇸",
    developmentIndex: 0.918,
    stability: 85
  },
  {
    id: "CAN",
    name: "Canada",
    officialName: "Canada",
    capital: "Ottawa",
    region: "North America",
    population: 41000000,
    area: 9984670,
    gdp: 2240000000000,
    currency: "Canadian Dollar",
    currencyCode: "CAD",
    government: "Federal Parliamentary Monarchy",
    flag: "🇨🇦",
    developmentIndex: 0.935,
    stability: 90
  },
  {
    id: "AUS",
    name: "Australia",
    officialName: "Commonwealth of Australia",
    capital: "Canberra",
    region: "Oceania",
    population: 27000000,
    area: 7692024,
    gdp: 1800000000000,
    currency: "Australian Dollar",
    currencyCode: "AUD",
    government: "Federal Parliamentary Monarchy",
    flag: "🇦🇺",
    developmentIndex: 0.958,
    stability: 90
  }
];

export function getCountryById(
  id: string
): CountryProfile | undefined {
  return COUNTRIES.find(
    country => country.id === id.toUpperCase()
  );
}

export function getCountriesByRegion(
  region: CountryRegion
): CountryProfile[] {
  return COUNTRIES.filter(
    country => country.region === region
  );
}

export function searchCountries(
  query: string
): CountryProfile[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) return COUNTRIES;

  return COUNTRIES.filter(country =>
    country.name.toLowerCase().includes(normalizedQuery) ||
    country.officialName.toLowerCase().includes(normalizedQuery) ||
    country.capital.toLowerCase().includes(normalizedQuery) ||
    country.id.toLowerCase() === normalizedQuery
  );
}

export function getWorldStatistics() {
  return {
    countryCount: COUNTRIES.length,
    totalPopulation: COUNTRIES.reduce(
      (sum, country) => sum + country.population,
      0
    ),
    totalGDP: COUNTRIES.reduce(
      (sum, country) => sum + country.gdp,
      0
    ),
    totalArea: COUNTRIES.reduce(
      (sum, country) => sum + country.area,
      0
    )
  };
}
