
import type {
  DiplomaticRelation,
  DiplomaticStatus
} from "../types/game";

export interface DiplomaticAction {
  type:
    | "diplomatic_visit"
    | "trade_agreement"
    | "military_alliance"
    | "economic_sanctions"
    | "peace_treaty"
    | "public_statement";
  targetCountryId: string;
  intensity: number;
}

export interface DiplomaticResult {
  relation: DiplomaticRelation;
  previousRelationship: number;
  newRelationship: number;
  relationshipChange: number;
  success: boolean;
  message: string;
}

function clamp(value: number): number {
  return Math.max(-100, Math.min(100, value));
}

function determineStatus(
  relationship: number
): DiplomaticStatus {
  if (relationship >= 70) return "Allied";
  if (relationship >= 30) return "Friendly";
  if (relationship >= -29) return "Neutral";
  if (relationship >= -69) return "Tense";
  return "Hostile";
}

export function createDiplomaticRelation(
  countryId: string
): DiplomaticRelation {
  return {
    countryId,
    status: "Neutral",
    relationship: 0,
    tradeAgreement: false,
    alliance: false,
    sanctions: false
  };
}

export function calculateDiplomaticAction(
  current: DiplomaticRelation,
  action: DiplomaticAction
): DiplomaticResult {
  if (!action.targetCountryId.trim()) {
    throw new Error("الدولة المستهدفة غير محددة.");
  }

  if (
    !Number.isFinite(action.intensity) ||
    action.intensity < 1 ||
    action.intensity > 100
  ) {
    throw new Error("شدة القرار يجب أن تكون بين 1 و100.");
  }

  const relation = { ...current };
  const previousRelationship = relation.relationship;
  const intensity = action.intensity / 100;

  let change = 0;
  let message = "";

  switch (action.type) {
    case "diplomatic_visit":
      change = 8 * intensity;
      message = "تم تنفيذ زيارة دبلوماسية.";
      break;

    case "trade_agreement":
      change = 12 * intensity;
      relation.tradeAgreement = true;
      message = "تم توقيع اتفاقية تجارية.";
      break;

    case "military_alliance":
      change = 18 * intensity;
      relation.alliance = true;
      message = "تم إنشاء تحالف عسكري.";
      break;

    case "economic_sanctions":
      change = -20 * intensity;
      relation.sanctions = true;
      relation.tradeAgreement = false;
      message = "تم فرض عقوبات اقتصادية.";
      break;

    case "peace_treaty":
      change = 25 * intensity;
      relation.sanctions = false;
      message = "تم توقيع معاهدة سلام.";
      break;

    case "public_statement":
      change = -5 * intensity;
      message = "تم إصدار تصريح رسمي.";
      break;
  }

  relation.relationship = clamp(
    previousRelationship + change
  );

  relation.status = determineStatus(
    relation.relationship
  );

  const relationshipChange =
    relation.relationship - previousRelationship;

  return {
    relation,
    previousRelationship,
    newRelationship: relation.relationship,
    relationshipChange,
    success: true,
    message
  };
}

export function calculateRelationsSummary(
  relations: DiplomaticRelation[]
) {
  return {
    totalCountries: relations.length,

    allies: relations.filter(
      (relation) => relation.status === "Allied"
    ).length,

    friendly: relations.filter(
      (relation) => relation.status === "Friendly"
    ).length,

    neutral: relations.filter(
      (relation) => relation.status === "Neutral"
    ).length,

    tense: relations.filter(
      (relation) => relation.status === "Tense"
    ).length,

    hostile: relations.filter(
      (relation) => relation.status === "Hostile"
    ).length,

    activeSanctions: relations.filter(
      (relation) => relation.sanctions
    ).length
  };
}
