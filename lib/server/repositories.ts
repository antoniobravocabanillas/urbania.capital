import { buyerUnits, marketplaceOffers, portfolioSeries, projects, walletRows } from "@/lib/mock-data";
import { participantSeeds } from "@/lib/domain/participants";

export const projectRepository = {
  list(filters?: { district?: string; status?: string }) {
    return projects.filter((project) => {
      if (filters?.district && project.district !== filters.district) return false;
      if (filters?.status && project.status !== filters.status) return false;
      return true;
    });
  },
  findById(id: string) {
    return projects.find((project) => project.id === id);
  },
};

export const participantRepository = {
  list() {
    return participantSeeds;
  },
  findById(id: string) {
    return participantSeeds.find((participant) => participant.id === id);
  },
  findByEmail(email: string) {
    return participantSeeds.find((participant) => participant.email.toLowerCase() === email.toLowerCase());
  },
};

export const marketplaceRepository = {
  listOffers(projectId?: string) {
    return marketplaceOffers.filter((offer) => !projectId || offer.projectId === projectId);
  },
};

export const walletRepository = {
  listRows() {
    return walletRows;
  },
  series() {
    return portfolioSeries;
  },
};

export const buyerRepository = {
  listUnits(status?: string) {
    return buyerUnits.filter((unit) => !status || unit.status === status);
  },
};
