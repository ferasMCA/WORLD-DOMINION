
export type PolicyCategory =
  | "economic"
  | "education"
  | "health"
  | "security"
  | "social"
  | "environment"
  | "infrastructure";

export type PolicyStatus =
  | "proposed"
  | "active"
  | "completed"
  | "cancelled";

export interface PolicyEffects {
  gdpGrowth: number;
  inflation: number;
  unemployment: number;
  stability: number;
  education: number;
  healthcare: number;
  infrastructure: number;
  environment: number;
}

export interface GovernmentPolicy {
  id: string;
  name: string;
  description: string;
  category: PolicyCategory;
  status: PolicyStatus;
  monthlyCost: number;
  durationMonths: number;
  elapsedMonths: number;
  effects: PolicyEffects;
}

export interface PolicyEvaluation {
  policyId: string;
  monthlyCost: number;
  remainingMonths: number;
  completed: boolean;
  effects: PolicyEffects;
}

export const DEFAULT_POLICY_EFFECTS: PolicyEffects = {
  gdpGrowth: 0,
  inflation: 0,
  unemployment: 0,
  stability: 0,
  education: 0,
  healthcare: 0,
  infrastructure: 0,
  environment: 0
};

export const GOVERNMENT_POLICY_TEMPLATES: GovernmentPolicy[] = [
  {
    id: "education_reform",
    name: "إصلاح التعليم",
    description: "تطوير المدارس والجامعات وتحسين جودة التعليم.",
    category: "education",
    status: "proposed",
    monthlyCost: 500_000_000,
    durationMonths: 60,
    elapsedMonths: 0,
    effects: {
      ...DEFAULT_POLICY_EFFECTS,
      gdpGrowth: 0.08,
      education: 0.5,
      stability: 0.1
    }
  },
  {
    id: "healthcare_reform",
    name: "إصلاح القطاع الصحي",
    description: "توسيع المستشفيات وتحسين الخدمات الطبية.",
    category: "health",
    status: "proposed",
    monthlyCost: 400_000_000,
    durationMonths: 48,
    elapsedMonths: 0,
    effects: {
      ...DEFAULT_POLICY_EFFECTS,
      healthcare: 0.6,
      stability: 0.15
    }
  },
  {
    id: "industrial_development",
    name: "التصنيع الوطني",
    description: "دعم المصانع والإنتاج المحلي.",
    category: "economic",
    status: "proposed",
    monthlyCost: 800_000_000,
    durationMonths: 72,
    elapsedMonths: 0,
    effects: {
      ...DEFAULT_POLICY_EFFECTS,
      gdpGrowth: 0.15,
      unemployment: -0.12,
      infrastructure: 0.1
    }
  },
  {
    id: "green_transition",
    name: "التحول إلى الطاقة النظيفة",
    description: "الاستثمار في الطاقة المتجددة وتقليل التلوث.",
    category: "environment",
    status: "proposed",
    monthlyCost: 600_000_000,
    durationMonths: 60,
    elapsedMonths: 0,
    effects: {
      ...DEFAULT_POLICY_EFFECTS,
      environment: 0.5,
      gdpGrowth: 0.04
    }
  },
  {
    id: "transport_modernization",
    name: "تحديث البنية التحتية",
    description: "تطوير الطرق والموانئ والسكك الحديدية.",
    category: "infrastructure",
    status: "proposed",
    monthlyCost: 1_000_000_000,
    durationMonths: 84,
    elapsedMonths: 0,
    effects: {
      ...DEFAULT_POLICY_EFFECTS,
      infrastructure: 0.7,
      gdpGrowth: 0.12,
      unemployment: -0.08
    }
  }
];

export function createPolicy(
  template: GovernmentPolicy
): GovernmentPolicy {
  return {
    ...template,
    status: "proposed",
    elapsedMonths: 0,
    effects: { ...template.effects }
  };
}

export function activatePolicy(
  policy: GovernmentPolicy
): GovernmentPolicy {
  if (policy.status !== "proposed") {
    throw new Error("Only proposed policies can be activated.");
  }

  if (
    policy.durationMonths <= 0 ||
    policy.monthlyCost < 0
  ) {
    throw new Error("Invalid policy duration or cost.");
  }

  return {
    ...policy,
    status: "active"
  };
}

export function evaluatePolicy(
  policy: GovernmentPolicy
): PolicyEvaluation {
  const remainingMonths = Math.max(
    0,
    policy.durationMonths - policy.elapsedMonths
  );

  return {
    policyId: policy.id,
    monthlyCost:
      policy.status === "active" ? policy.monthlyCost : 0,
    remainingMonths,
    completed:
      policy.status === "completed" ||
      (policy.status === "active" && remainingMonths === 0),
    effects:
      policy.status === "active"
        ? { ...policy.effects }
        : { ...DEFAULT_POLICY_EFFECTS }
  };
}

export function advancePolicyMonth(
  policy: GovernmentPolicy
): GovernmentPolicy {
  if (policy.status !== "active") {
    return policy;
  }

  const elapsedMonths = policy.elapsedMonths + 1;

  return {
    ...policy,
    elapsedMonths,
    status:
      elapsedMonths >= policy.durationMonths
        ? "completed"
        : "active"
  };
}

export function cancelPolicy(
  policy: GovernmentPolicy
): GovernmentPolicy {
  if (
    policy.status === "completed" ||
    policy.status === "cancelled"
  ) {
    return policy;
  }

  return {
    ...policy,
    status: "cancelled"
  };
}

export function calculatePoliciesMonthlyCost(
  policies: GovernmentPolicy[]
): number {
  return policies.reduce((total, policy) => {
    if (policy.status === "active") {
      return total + policy.monthlyCost;
    }

    return total;
  }, 0);
}

export function getActivePolicies(
  policies: GovernmentPolicy[]
): GovernmentPolicy[] {
  return policies.filter(
    (policy) => policy.status === "active"
  );
}

export function advanceAllPolicies(
  policies: GovernmentPolicy[]
): GovernmentPolicy[] {
  return policies.map(advancePolicyMonth);
}
