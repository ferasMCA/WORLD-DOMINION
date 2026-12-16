
import { COUNTRIES } from "./countries";

interface CountryRecord {
  id: string;
  name: string;
  population: number;
  area: number;
  gdp: number;
  currencyCode: string;
  developmentIndex: number;
  stability: number;
}

export interface CountryValidationIssue {
  countryId: string;
  countryName: string;
  field: string;
  message: string;
}

export interface CountryValidationReport {
  totalCountries: number;
  validCountries: number;
  invalidCountries: number;
  duplicateIds: string[];
  issues: CountryValidationIssue[];
  isValid: boolean;
}

export function validateCountries(): CountryValidationReport {
  const countries = COUNTRIES as unknown as CountryRecord[];

  const issues: CountryValidationIssue[] = [];
  const idCounts = new Map<string, number>();

  for (const country of countries) {
    if (!country || typeof country !== "object") {
      issues.push({
        countryId: "UNKNOWN",
        countryName: "Unknown",
        field: "country",
        message: "Invalid country record."
      });
      continue;
    }

    const id = String(country.id ?? "UNKNOWN");
    const name = String(country.name ?? "Unknown");

    idCounts.set(id, (idCounts.get(id) ?? 0) + 1);

    const checks: Array<{
      field: keyof CountryRecord;
      valid: boolean;
      message: string;
    }> = [
      {
        field: "id",
        valid: typeof country.id === "string" && country.id.length === 3,
        message: "Country ID must contain exactly 3 characters."
      },
      {
        field: "name",
        valid: typeof country.name === "string" && country.name.trim().length > 0,
        message: "Country name is missing."
      },
      {
        field: "population",
        valid: Number.isFinite(country.population) && country.population > 0,
        message: "Population must be a positive number."
      },
      {
        field: "area",
        valid: Number.isFinite(country.area) && country.area > 0,
        message: "Area must be a positive number."
      },
      {
        field: "gdp",
        valid: Number.isFinite(country.gdp) && country.gdp >= 0,
        message: "GDP cannot be negative or invalid."
      },
      {
        field: "currencyCode",
        valid: typeof country.currencyCode === "string" && country.currencyCode.length === 3,
        message: "Currency code must contain 3 characters."
      },
      {
        field: "developmentIndex",
        valid:
          Number.isFinite(country.developmentIndex) &&
          country.developmentIndex >= 0 &&
          country.developmentIndex <= 1,
        message: "Development index must be between 0 and 1."
      },
      {
        field: "stability",
        valid:
          Number.isFinite(country.stability) &&
          country.stability >= 0 &&
          country.stability <= 100,
        message: "Stability must be between 0 and 100."
      }
    ];

    for (const check of checks) {
      if (!check.valid) {
        issues.push({
          countryId: id,
          countryName: name,
          field: check.field,
          message: check.message
        });
      }
    }
  }

  const duplicateIds = [...idCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([id]) => id);

  for (const id of duplicateIds) {
    issues.push({
      countryId: id,
      countryName: "Duplicate entry",
      field: "id",
      message: "This country ID appears more than once."
    });
  }

  const invalidCountryIds = new Set(
    issues.map((issue) => issue.countryId)
  );

  const invalidCountries = invalidCountryIds.size;

  return {
    totalCountries: countries.length,
    validCountries: Math.max(0, countries.length - invalidCountries),
    invalidCountries,
    duplicateIds,
    issues,
    isValid: issues.length === 0
  };
}

export function getCountryValidationSummary(): string {
  const report = validateCountries();

  return [
    `Total countries: ${report.totalCountries}`,
    `Valid countries: ${report.validCountries}`,
    `Invalid countries: ${report.invalidCountries}`,
    `Duplicate IDs: ${report.duplicateIds.length}`,
    `Database status: ${report.isValid ? "VALID" : "NEEDS REVIEW"}`
  ].join("\n");
}
