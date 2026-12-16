
import { runGameValidationTests } from "./gameValidation.test";

export interface TestSuiteReport {
  total: number;
  passed: number;
  failed: number;
  successRate: number;
  successful: boolean;
  results: {
    name: string;
    passed: boolean;
    message: string;
  }[];
}

export function runValidationSuite(): TestSuiteReport {
  const results = runGameValidationTests();

  const passed = results.filter(
    (result) => result.passed
  ).length;

  const failed = results.length - passed;

  const successRate =
    results.length === 0
      ? 0
      : Math.round((passed / results.length) * 100);

  return {
    total: results.length,
    passed,
    failed,
    successRate,
    successful: failed === 0 && results.length > 0,
    results,
  };
}

export function printValidationSuite(): string {
  const report = runValidationSuite();

  const lines = [
    "=== WORLD DOMINION TEST SUITE ===",
    `Total tests: ${report.total}`,
    `Passed: ${report.passed}`,
    `Failed: ${report.failed}`,
    `Success rate: ${report.successRate}%`,
    `Overall status: ${
      report.successful ? "SUCCESS" : "FAILED"
    }`,
    "",
  ];

  for (const result of report.results) {
    lines.push(
      `${result.passed ? "[PASS]" : "[FAIL]"} ${result.name}`
    );

    if (!result.passed) {
      lines.push(`  Error: ${result.message}`);
    }
  }

  return lines.join("\n");
}
