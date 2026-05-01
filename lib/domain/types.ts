export type ParticipantRole = "owner" | "investor" | "buyer" | "strategic_partner" | "legal_advisor";
export type UserRole = ParticipantRole | "admin";

export type RiskProfile = "conservative" | "balanced" | "growth" | "professional";

export type ParticipantStatus = "draft" | "pending_review" | "verified" | "rejected";

export type Participant = {
  id: string;
  type: "natural" | "company";
  role: ParticipantRole;
  name: string;
  document: string;
  email: string;
  phone: string;
  district?: string;
  ticketTarget?: number;
  riskProfile?: RiskProfile;
  status: ParticipantStatus;
  createdAt: string;
  complianceNotes: string[];
};

export type ParticipantInput = Omit<Participant, "id" | "status" | "createdAt" | "complianceNotes">;

export type SimulationInput = {
  address: string;
  district: "Pueblo Libre" | "Magdalena" | "Jesus Maria";
  area: number;
  zoning: string;
  propertyState: string;
};

export type MarketplaceOrderInput = {
  participantId: string;
  projectId: string;
  amount: number;
  limitPrice: number;
};
