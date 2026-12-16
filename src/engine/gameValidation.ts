
import type { Country, GameState } from "../types/game";

export type ValidationSeverity = "error" | "warning";

export interface ValidationIssue {
  severity: ValidationSeverity;
  code: string;
  message: string;
  countryId?: string;
}

export interface GameValidationReport {
  valid: boolean;
  errors: number;
  warnings: number;
  issues: ValidationIssue[];
}

function addIssue(
  issues: ValidationIssue[],
  severity: ValidationSeverity,
  code: string,
  message: string,
  countryId?: string
): void {
  issues.push({
    severity,
    code,
    message,
    countryId,
  });
}

function validateCountry(
  country: Country,
  issues: ValidationIssue[]
): void {
  if (!country.id || !country.name) {
    addIssue(
      issues,
      "error",
      "INVALID_COUNTRY_ID",
      "الدولة تفتقد المعرف أو الاسم."
    );
    return;
  }

  if (!Number.isFinite(country.population) || country.population < 0) {
    addIssue(
      issues,
      "error",
      "INVALID_POPULATION",
      `عدد سكان ${country.name} غير صالح.`,
      country.id
    );
  }

  if (!Number.isFinite(country.area) || country.area <= 0) {
    addIssue(
      issues,
      "error",
      "INVALID_AREA",
      `مساحة ${country.name} غير صالحة.`,
      country.id
    );
  }

  if (!Number.isFinite(country.gdp) || country.gdp < 0) {
    addIssue(
      issues,
      "error",
      "INVALID_GDP",
      `الناتج المحلي ${country.name} غير صالح.`,
      country.id
    );
  }

  if (
    !Number.isFinite(country.developmentIndex) ||
    country.developmentIndex < 0 ||
    country.developmentIndex > 1
  ) {
    addIssue(
      issues,
      "warning",
      "INVALID_DEVELOPMENT_INDEX",
      `مؤشر التنمية في ${country.name} خارج النطاق 0 إلى 1.`,
      country.id
    );
  }

  if (
    !Number.isFinite(country.stability) ||
    country.stability < 0 ||
    country.stability > 100
  ) {
    addIssue(
      issues,
      "warning",
      "INVALID_STABILITY",
      `مؤشر الاستقرار في ${country.name} خارج النطاق 0 إلى 100.`,
      country.id
    );
  }
}

export function validateGameState(
  state: GameState
): GameValidationReport {
  const issues: ValidationIssue[] = [];
  const countries = state.countries ?? [];
  const relations = state.relations ?? [];
  const countryIds = new Set<string>();

  if (countries.length === 0) {
    addIssue(
      issues,
      "warning",
      "EMPTY_WORLD",
      "لا توجد دول محملة في عالم اللعبة."
    );
  }

  for (const country of countries) {
    if (countryIds.has(country.id)) {
      addIssue(
        issues,
        "error",
        "DUPLICATE_COUNTRY",
        `معرف الدولة ${country.id} مكرر.`,
        country.id
      );
      continue;
    }

    countryIds.add(country.id);
    validateCountry(country, issues);
  }

  for (const relation of relations) {
    const firstExists = countryIds.has(relation.countryA);
    const secondExists = countryIds.has(relation.countryB);

    if (!firstExists || !secondExists) {
      addIssue(
        issues,
        "error",
        "BROKEN_DIPLOMATIC_RELATION",
        `علاقة دبلوماسية تشير إلى دولة غير موجودة: ${relation.countryA} / ${relation.countryB}.`
      );
    }

    if (relation.countryA === relation.countryB) {
      addIssue(
        issues,
        "warning",
        "SELF_DIPLOMACY",
        `الدولة ${relation.countryA} لديها علاقة دبلوماسية مع نفسها.`
      );
    }
  }

  const errors = issues.filter(
    (issue) => issue.severity === "error"
  ).length;

  const warnings = issues.filter(
    (issue) => issue.severity === "warning"
  ).length;

  return {
    valid: errors === 0,
    errors,
    warnings,
    issues,
  };
}

export function formatValidationReport(
  report: GameValidationReport
): string {
  const lines = [
    "WORLD DOMINION - GAME VALIDATION",
    `Status: ${report.valid ? "VALID" : "INVALID"}`,
    `Errors: ${report.errors}`,
    `Warnings: ${report.warnings}`,
    "",
  ];

  for (const issue of report.issues) {
    lines.push(
      `[${issue.severity.toUpperCase()}] ${issue.code}: ${issue.message}`
    );
  }

  return lines.join("\n");
}
