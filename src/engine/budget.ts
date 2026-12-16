
export interface BudgetAllocation {
  defense: number;
  education: number;
  healthcare: number;
  infrastructure: number;
  industry: number;
  agriculture: number;
  research: number;
  socialProtection: number;
  administration: number;
}

export interface NationalBudget {
  totalRevenue: number;
  previousDebt: number;
  allocations: BudgetAllocation;
  totalExpenditure: number;
  budgetBalance: number;
  newDebt: number;
  finalDebt: number;
}

export interface BudgetInput {
  revenue: number;
  previousDebt: number;
  allocations: BudgetAllocation;
}

const allocationKeys: (keyof BudgetAllocation)[] = [
  "defense",
  "education",
  "healthcare",
  "infrastructure",
  "industry",
  "agriculture",
  "research",
  "socialProtection",
  "administration"
];

function validateAmount(value: number): boolean {
  return Number.isFinite(value) && value >= 0;
}

export function calculateTotalAllocation(
  allocations: BudgetAllocation
): number {
  return allocationKeys.reduce(
    (total, key) => total + allocations[key],
    0
  );
}

export function validateBudgetInput(
  input: BudgetInput
): string[] {
  const errors: string[] = [];

  if (!validateAmount(input.revenue)) {
    errors.push("إيرادات الدولة غير صالحة.");
  }

  if (!validateAmount(input.previousDebt)) {
    errors.push("قيمة الدين السابق غير صالحة.");
  }

  for (const key of allocationKeys) {
    if (!validateAmount(input.allocations[key])) {
      errors.push(`قيمة القطاع ${key} غير صالحة.`);
    }
  }

  return errors;
}

export function calculateNationalBudget(
  input: BudgetInput
): NationalBudget {
  const errors = validateBudgetInput(input);

  if (errors.length > 0) {
    throw new Error(errors.join(" "));
  }

  const totalExpenditure = calculateTotalAllocation(
    input.allocations
  );

  const budgetBalance =
    input.revenue - totalExpenditure;

  const newDebt = Math.max(0, -budgetBalance);

  const debtReduction = Math.max(0, budgetBalance);

  const finalDebt = Math.max(
    0,
    input.previousDebt + newDebt - debtReduction
  );

  return {
    totalRevenue: input.revenue,
    previousDebt: input.previousDebt,
    allocations: { ...input.allocations },
    totalExpenditure,
    budgetBalance,
    newDebt,
    finalDebt
  };
}

export function calculateSectorShare(
  amount: number,
  totalExpenditure: number
): number {
  if (totalExpenditure <= 0) return 0;

  return (amount / totalExpenditure) * 100;
}
