export interface Participant {
  id: string;
  name: string;
  likes: string;
  assignedToId?: string | null; // The ID of the person they are buying FOR
  timestamp: number;
}

export interface MatchResult {
  giver: Participant;
  receiver: Participant;
}

export interface GiftSuggestion {
  title: string;
  description: string;
  estimatedPrice: string;
}
