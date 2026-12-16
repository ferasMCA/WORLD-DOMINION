
import type { GameState } from "../types/game";
import { validateGameState } from "./gameValidation";

interface TestResult {
  name: string;
  passed: boolean;
  message: string;
}

function assert(
  condition: boolean,
  message: string
): void {
  if (!condition) {
    throw new Error(message);
  }
}

export function runGameValidationTests(): TestResult[] {
  const results: TestResult[] = [];

  function test(
    name: string,
    callback: () => void
  ): void {
    try {
      callback();

      results.push({
        name,
        passed: true,
        message: "نجح الاختبار.",
      });
    } catch (error) {
      results.push({
        name,
        passed: false,
        message:
          error instanceof Error
            ? error.message
            : "خطأ غير معروف.",
      });
    }
  }

  test("اختبار العالم الفارغ", () => {
    const emptyState = {
      countries: [],
      relations: [],
    } as unknown as GameState;

    const report = validateGameState(emptyState);

    assert(
      report.valid,
      "العالم الفارغ لا يجب أن ينتج أخطاء قاتلة."
    );

    assert(
      report.warnings > 0,
      "يجب إصدار تحذير عند عدم وجود دول."
    );
  });

  test("اختبار التقرير", () => {
    const state = {
      countries: [],
      relations: [],
    } as unknown as GameState;

    const report = validateGameState(state);

    assert(
      Array.isArray(report.issues),
      "قائمة المشكلات يجب أن تكون مصفوفة."
    );

    assert(
      typeof report.errors === "number",
      "عدد الأخطاء يجب أن يكون رقماً."
    );

    assert(
      typeof report.warnings === "number",
      "عدد التحذيرات يجب أن يكون رقماً."
    );
  });

  return results;
}
