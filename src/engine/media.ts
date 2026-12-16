
export type MediaType =
  | "television"
  | "newspaper"
  | "digital"
  | "radio"
  | "social_media";

export interface MediaOrganization {
  id: string;
  name: string;
  type: MediaType;
  audience: number;
  credibility: number;
  independence: number;
  influence: number;
  governmentOwnership: number;
}

export interface PublicOpinion {
  countryId: string;
  governmentApproval: number;
  publicTrust: number;
  oppositionSupport: number;
  mediaFreedom: number;
  socialSatisfaction: number;
  politicalAwareness: number;
}

export interface MediaReport {
  countryId: string;
  totalOrganizations: number;
  totalAudience: number;
  averageCredibility: number;
  mediaFreedom: number;
  governmentApproval: number;
  publicTrust: number;
  oppositionSupport: number;
  mediaInfluence: number;
}

export interface PublicOpinionChange {
  governmentApproval: number;
  publicTrust: number;
  oppositionSupport: number;
  mediaFreedom: number;
  socialSatisfaction: number;
  politicalAwareness: number;
}

function clamp(value: number, min = 0, max = 100): number {
  return Math.min(max, Math.max(min, value));
}

export function validateMediaOrganization(
  organization: MediaOrganization
): boolean {
  return (
    organization.id.trim().length > 0 &&
    organization.name.trim().length > 0 &&
    organization.audience >= 0 &&
    organization.credibility >= 0 &&
    organization.credibility <= 100 &&
    organization.independence >= 0 &&
    organization.independence <= 100 &&
    organization.influence >= 0 &&
    organization.influence <= 100 &&
    organization.governmentOwnership >= 0 &&
    organization.governmentOwnership <= 100
  );
}

export function calculateMediaReport(
  countryId: string,
  organizations: MediaOrganization[],
  opinion: PublicOpinion
): MediaReport {
  const validOrganizations = organizations.filter(
    validateMediaOrganization
  );

  const totalAudience = validOrganizations.reduce(
    (sum, item) => sum + item.audience,
    0
  );

  const totalInfluence = validOrganizations.reduce(
    (sum, item) => sum + item.influence,
    0
  );

  const averageCredibility =
    validOrganizations.length > 0
      ? validOrganizations.reduce(
          (sum, item) => sum + item.credibility,
          0
        ) / validOrganizations.length
      : 0;

  const mediaInfluence =
    validOrganizations.length > 0
      ? totalInfluence / validOrganizations.length
      : 0;

  return {
    countryId,
    totalOrganizations: validOrganizations.length,
    totalAudience,
    averageCredibility: Number(
      averageCredibility.toFixed(2)
    ),
    mediaFreedom: clamp(opinion.mediaFreedom),
    governmentApproval: clamp(opinion.governmentApproval),
    publicTrust: clamp(opinion.publicTrust),
    oppositionSupport: clamp(opinion.oppositionSupport),
    mediaInfluence: Number(mediaInfluence.toFixed(2))
  };
}

export function advancePublicOpinion(
  opinion: PublicOpinion,
  changes: PublicOpinionChange
): PublicOpinion {
  return {
    ...opinion,
    governmentApproval: clamp(
      opinion.governmentApproval +
      changes.governmentApproval
    ),
    publicTrust: clamp(
      opinion.publicTrust + changes.publicTrust
    ),
    oppositionSupport: clamp(
      opinion.oppositionSupport +
      changes.oppositionSupport
    ),
    mediaFreedom: clamp(
      opinion.mediaFreedom + changes.mediaFreedom
    ),
    socialSatisfaction: clamp(
      opinion.socialSatisfaction +
      changes.socialSatisfaction
    ),
    politicalAwareness: clamp(
      opinion.politicalAwareness +
      changes.politicalAwareness
    )
  };
}

export function calculateGovernmentApproval(
  opinion: PublicOpinion
): number {
  return Number(
    clamp(
      opinion.governmentApproval * 0.40 +
      opinion.publicTrust * 0.20 +
      opinion.socialSatisfaction * 0.30 +
      opinion.politicalAwareness * 0.10
    ).toFixed(2)
  );
}

export function calculateMediaOwnership(
  organizations: MediaOrganization[]
) {
  const valid = organizations.filter(
    validateMediaOrganization
  );

  const totalAudience = valid.reduce(
    (sum, item) => sum + item.audience,
    0
  );

  const governmentAudience = valid.reduce(
    (sum, item) =>
      sum +
      item.audience *
      (item.governmentOwnership / 100),
    0
  );

  return {
    governmentOwnedAudience: governmentAudience,
    independentAudience:
      totalAudience - governmentAudience,
    governmentMarketShare:
      totalAudience > 0
        ? Number(
            (governmentAudience / totalAudience * 100)
              .toFixed(2)
          )
        : 0
  };
}

export function calculateMediaFreedomScore(
  organizations: MediaOrganization[]
): number {
  const valid = organizations.filter(
    validateMediaOrganization
  );

  if (valid.length === 0) return 0;

  return Number(
    (
      valid.reduce(
        (sum, item) => sum + item.independence,
        0
      ) / valid.length
    ).toFixed(2)
  );
}
