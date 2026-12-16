
export type DebtType =
  | "domestic"
  | "international"
  | "institutional";

export interface GovernmentLoan {
  id: string;
  lender: string;
  type: DebtType;
  principal: number;
  annualInterestRate: number;
  durationMonths: number;
  remainingMonths: number;
  monthlyPayment: number;
}

export interface DebtPortfolio {
  gdp: number;
  governmentDebt: number;
  loans: GovernmentLoan[];
}

export interface DebtSummary {
  totalDebt: number;
  debtToGdp: number;
  annualInterestCost: number;
  monthlyDebtPayments: number;
  riskLevel: "low" | "moderate" | "high" | "critical";
}

function validatePositive(
  value: number,
  name: string,
  allowZero = false
): void {
  if (
    !Number.isFinite(value) ||
    (allowZero ? value < 0 : value <= 0)
  ) {
    throw new Error(`Invalid ${name}.`);
  }
}

export function calculateMonthlyPayment(
  principal: number,
  annualInterestRate: number,
  durationMonths: number
): number {
  validatePositive(principal, "principal");
  validatePositive(annualInterestRate, "interest rate", true);
  validatePositive(durationMonths, "duration");

  if (!Number.isInteger(durationMonths)) {
    throw new Error("Duration must be an integer.");
  }

  const monthlyRate = annualInterestRate / 100 / 12;

  if (monthlyRate === 0) {
    return principal / durationMonths;
  }

  const factor = Math.pow(1 + monthlyRate, durationMonths);

  return (
    principal *
    monthlyRate *
    factor /
    (factor - 1)
  );
}

export function createGovernmentLoan(
  loan: Omit<
    GovernmentLoan,
    "remainingMonths" | "monthlyPayment"
  >
): GovernmentLoan {
  validatePositive(loan.principal, "principal");
  validatePositive(
    loan.annualInterestRate,
    "interest rate",
    true
  );
  validatePositive(loan.durationMonths, "duration");

  if (!Number.isInteger(loan.durationMonths)) {
    throw new Error("Duration must be an integer.");
  }

  return {
    ...loan,
    remainingMonths: loan.durationMonths,
    monthlyPayment: calculateMonthlyPayment(
      loan.principal,
      loan.annualInterestRate,
      loan.durationMonths
    )
  };
}

export function calculateDebtSummary(
  portfolio: DebtPortfolio
): DebtSummary {
  validatePositive(portfolio.gdp, "GDP");
  validatePositive(
    portfolio.governmentDebt,
    "government debt",
    true
  );

  const totalDebt = portfolio.governmentDebt;

  const annualInterestCost = portfolio.loans.reduce(
    (sum, loan) =>
      sum +
      loan.principal *
        loan.annualInterestRate /
        100,
    0
  );

  const monthlyDebtPayments = portfolio.loans.reduce(
    (sum, loan) =>
      sum +
      (loan.remainingMonths > 0
        ? loan.monthlyPayment
        : 0),
    0
  );

  const debtToGdp = (totalDebt / portfolio.gdp) * 100;

  let riskLevel: DebtSummary["riskLevel"];

  if (debtToGdp < 30) {
    riskLevel = "low";
  } else if (debtToGdp < 60) {
    riskLevel = "moderate";
  } else if (debtToGdp < 90) {
    riskLevel = "high";
  } else {
    riskLevel = "critical";
  }

  return {
    totalDebt,
    debtToGdp,
    annualInterestCost,
    monthlyDebtPayments,
    riskLevel
  };
}

export function advanceLoanOneMonth(
  loan: GovernmentLoan
): GovernmentLoan {
  if (loan.remainingMonths <= 0) {
    return {
      ...loan,
      remainingMonths: 0
    };
  }

  return {
    ...loan,
    remainingMonths: Math.max(
      0,
      loan.remainingMonths - 1
    )
  };
}

export function calculateDebtAfterBorrowing(
  currentDebt: number,
  newLoan: number
): number {
  validatePositive(currentDebt, "current debt", true);
  validatePositive(newLoan, "new loan", true);

  const result = currentDebt + newLoan;

  if (!Number.isFinite(result)) {
    throw new Error("Debt exceeds the supported numeric range.");
  }

  return result;
}

export function calculateDebtAfterRepayment(
  currentDebt: number,
  repayment: number
): number {
  validatePositive(currentDebt, "current debt", true);
  validatePositive(repayment, "repayment", true);

  return Math.max(0, currentDebt - repayment);
}

export function calculateDebtServiceRatio(
  annualDebtPayments: number,
  annualGovernmentRevenue: number
): number {
  validatePositive(
    annualDebtPayments,
    "annual debt payments",
    true
  );

  validatePositive(
    annualGovernmentRevenue,
    "government revenue",
    true
  );

  if (annualGovernmentRevenue === 0) {
    return annualDebtPayments === 0
      ? 0
      : Infinity;
  }

  return (
    annualDebtPayments /
    annualGovernmentRevenue
  ) * 100;
}
