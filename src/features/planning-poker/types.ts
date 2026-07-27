export const planningPokerCards = ['1', '2', '3', '5', '8', '13', '21', '?'] as const;

export type PlanningPokerVote = (typeof planningPokerCards)[number];
export type ParticipantRole = 'facilitator' | 'participant';

export interface PlanningPokerParticipant {
  id: string;
  name: string;
  role: ParticipantRole;
  vote: PlanningPokerVote | null;
  joinedAt: number;
}

export interface PlanningPokerRoom {
  code: string;
  story: string;
  revealed: boolean;
  participants: PlanningPokerParticipant[];
  createdAt: number;
  updatedAt: number;
}

export interface PlanningPokerStats {
  average: string;
  highest: string;
  lowest: string;
  consensus: string;
}
