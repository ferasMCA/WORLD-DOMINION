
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
 
  {
    id: "TUN",
    name: "Tunisia",
    officialName: "Republic of Tunisia",
    capital: "Tunis",
    region: "Africa",
    population: 12300000,
    area: 163610,
    gdp: 53000000000,
    currency: "Tunisian Dinar",
    currencyCode: "TND",
    government: "Presidential Republic",
    independenceYear: 1956,
    flag: "🇹🇳",
    developmentIndex: 0.732,
    stability: 65
  },
  {
    id: "LBY",
    name: "Libya",
    officialName: "State of Libya",
    capital: "Tripoli",
    region: "Africa",
    population: 7300000,
    area: 1759540,
    gdp: 48000000000,
    currency: "Libyan Dinar",
    currencyCode: "LYD",
    government: "Transitional Political System",
    independenceYear: 1951,
    flag: "🇱🇾",
    developmentIndex: 0.746,
    stability: 35
  },
  {
    id: "SDN",
    name: "Sudan",
    officialName: "Republic of the Sudan",
    capital: "Khartoum",
    region: "Africa",
    population: 51000000,
    area: 1886068,
    gdp: 30000000000,
    currency: "Sudanese Pound",
    currencyCode: "SDG",
    government: "Transitional Military Government",
    independenceYear: 1956,
    flag: "🇸🇩",
    developmentIndex: 0.511,
    stability: 20
  },
  {
    id: "ETH",
    name: "Ethiopia",
    officialName: "Federal Democratic Republic of Ethiopia",
    capital: "Addis Ababa",
    region: "Africa",
    population: 132000000,
    area: 1104300,
    gdp: 145000000000,
    currency: "Ethiopian Birr",
    currencyCode: "ETB",
    government: "Federal Parliamentary Republic",
    independenceYear: 1941,
    flag: "🇪🇹",
    developmentIndex: 0.492,
    stability: 45
  },
  {
    id: "KEN",
    name: "Kenya",
    officialName: "Republic of Kenya",
    capital: "Nairobi",
    region: "Africa",
    population: 56000000,
    area: 580367,
    gdp: 116000000000,
    currency: "Kenyan Shilling",
    currencyCode: "KES",
    government: "Presidential Republic",
    independenceYear: 1963,
    flag: "🇰🇪",
    developmentIndex: 0.601,
    stability: 60
  },
  {
    id: "GHA",
    name: "Ghana",
    officialName: "Republic of Ghana",
    capital: "Accra",
    region: "Africa",
    population: 35000000,
    area: 238533,
    gdp: 82000000000,
    currency: "Ghanaian Cedi",
    currencyCode: "GHS",
    government: "Presidential Republic",
    independenceYear: 1957,
    flag: "🇬🇭",
    developmentIndex: 0.628,
    stability: 70
  },
  {
    id: "SEN",
    name: "Senegal",
    officialName: "Republic of Senegal",
    capital: "Dakar",
    region: "Africa",
    population: 18500000,
    area: 196722,
    gdp: 34000000000,
    currency: "West African CFA Franc",
    currencyCode: "XOF",
    government: "Presidential Republic",
    independenceYear: 1960,
    flag: "🇸🇳",
    developmentIndex: 0.530,
    stability: 65
  },
  {
    id: "CIV",
    name: "Ivory Coast",
    officialName: "Republic of Côte d'Ivoire",
    capital: "Yamoussoukro",
    region: "Africa",
    population: 32000000,
    area: 322463,
    gdp: 87000000000,
    currency: "West African CFA Franc",
    currencyCode: "XOF",
    government: "Presidential Republic",
    independenceYear: 1960,
    flag: "🇨🇮",
    developmentIndex: 0.582,
    stability: 60
  },
  {
    id: "COD",
    name: "DR Congo",
    officialName: "Democratic Republic of the Congo",
    capital: "Kinshasa",
    region: "Africa",
    population: 110000000,
    area: 2344858,
    gdp: 79000000000,
    currency: "Congolese Franc",
    currencyCode: "CDF",
    government: "Semi-Presidential Republic",
    independenceYear: 1960,
    flag: "🇨🇩",
    developmentIndex: 0.522,
    stability: 35
  },
  {
    id: "AGO",
    name: "Angola",
    officialName: "Republic of Angola",
    capital: "Luanda",
    region: "Africa",
    population: 38000000,
    area: 1246700,
    gdp: 110000000000,
    currency: "Angolan Kwanza",
    currencyCode: "AOA",
    government: "Presidential Republic",
    independenceYear: 1975,
    flag: "🇦🇴",
    developmentIndex: 0.616,
    stability: 60
  },
  {
    id: "UGA",
    name: "Uganda",
    officialName: "Republic of Uganda",
    capital: "Kampala",
    region: "Africa",
    population: 50000000,
    area: 241550,
    gdp: 56000000000,
    currency: "Ugandan Shilling",
    currencyCode: "UGX",
    government: "Presidential Republic",
    independenceYear: 1962,
    flag: "🇺🇬",
    developmentIndex: 0.550,
    stability: 50
  },
  {
    id: "TZA",
    name: "Tanzania",
    officialName: "United Republic of Tanzania",
    capital: "Dodoma",
    region: "Africa",
    population: 69000000,
    area: 947303,
    gdp: 79000000000,
    currency: "Tanzanian Shilling",
    currencyCode: "TZS",
    government: "Presidential Republic",
    independenceYear: 1961,
    flag: "🇹🇿",
    developmentIndex: 0.555,
    stability: 65
  },
  {
    id: "RWA",
    name: "Rwanda",
    officialName: "Republic of Rwanda",
    capital: "Kigali",
    region: "Africa",
    population: 14000000,
    area: 26338,
    gdp: 14000000000,
    currency: "Rwandan Franc",
    currencyCode: "RWF",
    government: "Presidential Republic",
    independenceYear: 1962,
    flag: "🇷🇼",
    developmentIndex: 0.548,
    stability: 75
  },
  {
    id: "CMR",
    name: "Cameroon",
    officialName: "Republic of Cameroon",
    capital: "Yaoundé",
    region: "Africa",
    population: 29000000,
    area: 475442,
    gdp: 53000000000,
    currency: "Central African CFA Franc",
    currencyCode: "XAF",
    government: "Presidential Republic",
    independenceYear: 1960,
    flag: "🇨🇲",
    developmentIndex: 0.587,
    stability: 45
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
    id: "KOR",
    name: "South Korea",
    officialName: "Republic of Korea",
    capital: "Seoul",
    region: "Asia",
    population: 52000000,
    area: 100210,
    gdp: 1870000000000,
    currency: "South Korean Won",
    currencyCode: "KRW",
    government: "Presidential Republic",
    independenceYear: 1945,
    flag: "🇰🇷",
    developmentIndex: 0.929,
    stability: 85
  },
  {
    id: "IDN",
    name: "Indonesia",
    officialName: "Republic of Indonesia",
    capital: "Jakarta",
    region: "Asia",
    population: 284000000,
    area: 1904569,
    gdp: 1400000000000,
    currency: "Indonesian Rupiah",
    currencyCode: "IDR",
    government: "Presidential Republic",
    independenceYear: 1945,
    flag: "🇮🇩",
    developmentIndex: 0.728,
    stability: 75
  },
  {
    id: "PAK",
    name: "Pakistan",
    officialName: "Islamic Republic of Pakistan",
    capital: "Islamabad",
    region: "Asia",
    population: 255000000,
    area: 881913,
    gdp: 373000000000,
    currency: "Pakistani Rupee",
    currencyCode: "PKR",
    government: "Federal Parliamentary Republic",
    independenceYear: 1947,
    flag: "🇵🇰",
    developmentIndex: 0.544,
    stability: 45
  },
  {
    id: "IRN",
    name: "Iran",
    officialName: "Islamic Republic of Iran",
    capital: "Tehran",
    region: "Asia",
    population: 92000000,
    area: 1648195,
    gdp: 475000000000,
    currency: "Iranian Rial",
    currencyCode: "IRR",
    government: "Islamic Republic",
    independenceYear: 1979,
    flag: "🇮🇷",
    developmentIndex: 0.799,
    stability: 55
  },
  {
    id: "ARE",
    name: "United Arab Emirates",
    officialName: "United Arab Emirates",
    capital: "Abu Dhabi",
    region: "Asia",
    population: 11000000,
    area: 83600,
    gdp: 550000000000,
    currency: "UAE Dirham",
    currencyCode: "AED",
    government: "Federal Monarchy",
    independenceYear: 1971,
    flag: "🇦🇪",
    developmentIndex: 0.937,
    stability: 90
  },
    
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
