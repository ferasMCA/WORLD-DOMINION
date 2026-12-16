
export type PoliticalSystem =
  | "presidential"
  | "parliamentary"
  | "semi_presidential"
  | "monarchy";

export interface PoliticalParty {
  id: string;
  name: string;
  ideology: string;
  popularity: number;
  seats: number;
}

export interface ElectionCandidate {
  id: string;
  name: string;
  partyId: string;
  popularity: number;
  campaignStrength: number;
}

export interface Election {
  id: string;
  countryId: string;
  year: number;
  candidates: ElectionCandidate[];
  status: "scheduled" | "completed";
}

export interface ElectionResult {
  candidateId: string;
  votes: number;
  voteShare: number;
}

export interface ElectionOutcome {
  electionId: string;
  winnerId: string;
  results: ElectionResult[];
  totalVotes: number;
}

const clamp = (
  value: number,
  min: number,
  max: number
): number => Math.min(max, Math.max(min, value));

export function createCandidate(
  candidate: ElectionCandidate
): ElectionCandidate {
  return {
    ...candidate,
    popularity: clamp(candidate.popularity, 0, 100),
    campaignStrength: clamp(candidate.campaignStrength, 0, 100)
  };
}

export function createElection(
  election: Election
): Election {
  if (election.candidates.length < 2) {
    throw new Error("An election requires at least two candidates.");
  }

  return {
    ...election,
    candidates: election.candidates.map(createCandidate),
    status: "scheduled"
  };
}

export function calculateElection(
  election: Election,
  totalVotes: number,
  random: () => number = Math.random
): ElectionOutcome {
  if (election.status !== "scheduled") {
    throw new Error("This election has already been completed.");
  }

  if (
    !Number.isSafeInteger(totalVotes) ||
    totalVotes <= 0
  ) {
    throw new Error("Total votes must be a positive safe integer.");
  }

  const candidates = election.candidates;

  if (candidates.length < 2) {
    throw new Error("At least two candidates are required.");
  }

  const weights = candidates.map((candidate) => {
    const base =
      candidate.popularity * 0.7 +
      candidate.campaignStrength * 0.3;

    const variation = 0.9 + random() * 0.2;

    return Math.max(0.01, base * variation);
  });

  const totalWeight = weights.reduce(
    (sum, weight) => sum + weight,
    0
  );

  const exactVotes = weights.map(
    (weight) => (weight / totalWeight) * totalVotes
  );

  const votes = exactVotes.map(Math.floor);

  let remainingVotes =
    totalVotes - votes.reduce((sum, value) => sum + value, 0);

  const remainders = exactVotes
    .map((value, index) => ({
      index,
      remainder: value - Math.floor(value)
    }))
    .sort((a, b) => b.remainder - a.remainder);

  for (let i = 0; i < remainingVotes; i++) {
    votes[remainders[i].index]++;
  }

  const results = candidates
    .map((candidate, index) => ({
      candidateId: candidate.id,
      votes: votes[index],
      voteShare: (votes[index] / totalVotes) * 100
    }))
    .sort((a, b) => b.votes - a.votes);

  return {
    electionId: election.id,
    winnerId: results[0].candidateId,
    results,
    totalVotes
  };
}

export function updatePartySeats(
  parties: PoliticalParty[],
  outcome: ElectionOutcome
): PoliticalParty[] {
  const winningShares = new Map<string, number>();

  for (const result of outcome.results) {
    winningShares.set(
      result.candidateId,
      result.voteShare
    );
  }

  const totalSeats = parties.reduce(
    (sum, party) => sum + party.seats,
    0
  );

  if (totalSeats <= 0) return parties;

  return parties.map((party) => ({
    ...party,
    seats: Math.max(
      0,
      Math.round(
        totalSeats *
        (winningShares.get(party.id) ?? 0) / 100
      )
    )
  }));
}

export function getElectionWinner(
  outcome: ElectionOutcome
): ElectionResult | undefined {
  return [...outcome.results].sort(
    (a, b) => b.votes - a.votes
  )[0];
}
