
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
  issues.push({ severity, code, message, countryId });
}

function checkNumber(
  value: number,
  label: string,
  countryId: string,
  issues: ValidationIssue[],
  allowZero = true
): void {
  if (
    !Number.isFinite(value) ||
    (allowZero ? value < 0 : value <= 0)
  ) {
    addIssue(
      issues,
      "error",
      "INVALID_NUMBER",
      `${label} في الدولة غير صالح.`,
      countryId
    );
  }
}

function validateCountry(
  country: Country,
  issues: ValidationIssue[]
): void {
  if (!country.id || !country.name) {
    addIssue(
      issues,
      "error",
      "INVALID_COUNTRY",
      "الدولة تفتقد المعرف أو الاسم."
    );
    return;
  }

  checkNumber(
    country.economic.gdp,
    "الناتج المحلي",
    country.id,
    issues
  );

  checkNumber(
    country.population.total,
    "عدد السكان",
    country.id,
    issues
  );

  checkNumber(
    country.stability,
    "الاستقرار",
    country.id,
    issues
  );

  checkNumber(
    country.technologyLevel,
    "مستوى التكنولوجيا",
    country.id,
    issues
  );

  if (
    country.stability > 100 ||
    country.happiness < 0 ||
    country.happiness > 100
  ) {
    addIssue(
      issues,
      "warning",
      "UNUSUAL_INDICATOR",
      "أحد مؤشرات الدولة خارج النطاق المتوقع.",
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
    if (!countryIds.has(relation.countryId)) {
      addIssue(
        issues,
        "error",
        "UNKNOWN_RELATION_COUNTRY",
        `العلاقة تشير إلى دولة غير موجودة: ${relation.countryId}.`,
        relation.countryId
      );
    }

    if (
      !Number.isFinite(relation.relationship) ||
      relation.relationship < -100 ||
      relation.relationship > 100
    ) {
      addIssue(
        issues,
        "warning",
        "INVALID_RELATIONSHIP_SCORE",
        `درجة العلاقة الدبلوماسية غير صالحة: ${relation.countryId}.`,
        relation.countryId
      );
    }
  }

  if (
    state.date.month < 1 ||
    state.date.month > 12 ||
    state.date.year < 1 ||
    state.date.turn < 0
  ) {
    addIssue(
      issues,
      "error",
      "INVALID_GAME_DATE",
      "تاريخ اللعبة أو رقم الدور غير صالح."
    );
  }

  if (
    state.selectedCountryId !== null &&
    !countryIds.has(state.selectedCountryId)
  ) {
    addIssue(
      issues,
      "warning",
      "UNKNOWN_SELECTED_COUNTRY",
      "الدولة المختارة غير موجودة في العالم."
    );
  }

  const errors = issues.filter(
    item => item.severity === "error"
  ).length;

  const warnings = issues.filter(
    item => item.severity === "warning"
  ).length;

  return {
    valid: errors === 0,
    errors,
    warnings,
    issues
  };
}

export function formatValidationReport(
  report: GameValidationReport
): string {
  const lines = [
    "WORLD DOMINION - VALIDATION REPORT",
    `Status: ${report.valid ? "VALID" : "INVALID"}`,
    `Errors: ${report.errors}`,
    `Warnings: ${report.warnings}`,
    ""
  ];

  for (const issue of report.issues) {
    lines.push(
      `[${issue.severity.toUpperCase()}] ${issue.code}: ${issue.message}`
    );
  }

  return lines.join("\n");
}
