import { ProjectStatus as DbProjectStatus, UnitStatus as DbUnitStatus } from "@prisma/client";
import { buyerUnits, marketplaceOffers, portfolioSeries, projects, walletRows } from "@/lib/mock-data";
import { participantSeeds } from "@/lib/domain/participants";
import type { Participant, ParticipantInput } from "@/lib/domain/types";
import { hasDatabaseUrl, prisma } from "@/lib/server/db";

export const projectRepository = {
  async list(filters?: { district?: string; status?: string }) {
    if (hasDatabaseUrl()) {
      const rows = await prisma.project.findMany({
        where: {
          district: filters?.district,
          status: filters?.status ? toDbProjectStatus(filters.status) : undefined,
        },
        include: { timeline: { orderBy: { order: "asc" } } },
        orderBy: { createdAt: "asc" },
      });
      return rows.map(mapDbProject);
    }

    return projects.filter((project) => {
      if (filters?.district && project.district !== filters.district) return false;
      if (filters?.status && project.status !== filters.status) return false;
      return true;
    });
  },
  async findById(id: string) {
    if (hasDatabaseUrl()) {
      const project = await prisma.project.findUnique({
        where: { id },
        include: { timeline: { orderBy: { order: "asc" } } },
      });
      return project ? mapDbProject(project) : undefined;
    }

    return projects.find((project) => project.id === id);
  },
  async update(id: string, input: Partial<{
    name: string;
    district: string;
    targetCapital: number;
    raisedCapital: number;
    roi: number;
    durationMonths: number;
    minInvestment: number;
    status: string;
    referencePrice: number;
    lastOperation: number;
    description: string;
  }>) {
    if (hasDatabaseUrl()) {
      const row = await prisma.project.update({
        where: { id },
        data: {
          name: input.name,
          district: input.district,
          targetCapital: input.targetCapital,
          raisedCapital: input.raisedCapital,
          roi: input.roi,
          durationMonths: input.durationMonths,
          minInvestment: input.minInvestment,
          status: input.status ? toDbProjectStatus(input.status) : undefined,
          referencePrice: input.referencePrice,
          lastOperation: input.lastOperation,
          description: input.description,
        },
        include: { timeline: { orderBy: { order: "asc" } } },
      });
      return mapDbProject(row);
    }

    const project = projects.find((item) => item.id === id);
    return project ? { ...project, ...input } : undefined;
  },
};

export const participantRepository = {
  async list() {
    if (hasDatabaseUrl()) {
      const rows = await prisma.participant.findMany({ orderBy: { createdAt: "asc" } });
      return rows.map(mapDbParticipant);
    }

    return participantSeeds;
  },
  async findById(id: string) {
    if (hasDatabaseUrl()) {
      const row = await prisma.participant.findFirst({ where: { OR: [{ id }, { code: id }] } });
      return row ? mapDbParticipant(row) : undefined;
    }

    return participantSeeds.find((participant) => participant.id === id);
  },
  async findByEmail(email: string) {
    if (hasDatabaseUrl()) {
      const row = await prisma.participant.findUnique({ where: { email } });
      return row ? mapDbParticipant(row) : undefined;
    }

    return participantSeeds.find((participant) => participant.email.toLowerCase() === email.toLowerCase());
  },
  async create(input: ParticipantInput & { code: string; status: Participant["status"]; complianceNotes: string[] }) {
    if (!hasDatabaseUrl()) {
      return {
        id: input.code,
        ...input,
        createdAt: new Date().toISOString(),
      };
    }

    const row = await prisma.participant.create({
      data: {
        code: input.code,
        type: input.type,
        role: input.role,
        name: input.name,
        document: input.document,
        email: input.email,
        phone: input.phone,
        district: input.district,
        ticketTarget: input.ticketTarget,
        riskProfile: input.riskProfile,
        status: input.status,
        complianceNotes: input.complianceNotes,
      },
    });

    return mapDbParticipant(row);
  },
  async update(id: string, input: Partial<Pick<Participant, "status" | "complianceNotes" | "ticketTarget" | "district" | "phone" | "email">>) {
    if (hasDatabaseUrl()) {
      const row = await prisma.participant.update({
        where: { code: id },
        data: {
          status: input.status,
          complianceNotes: input.complianceNotes,
          ticketTarget: input.ticketTarget,
          district: input.district,
          phone: input.phone,
          email: input.email,
        },
      });
      return mapDbParticipant(row);
    }

    const participant = participantSeeds.find((item) => item.id === id);
    return participant ? { ...participant, ...input } : undefined;
  },
};

export const marketplaceRepository = {
  async listOffers(projectId?: string) {
    if (hasDatabaseUrl()) {
      const rows = await prisma.marketplaceOffer.findMany({
        where: { projectId },
        include: { project: true },
        orderBy: { createdAt: "desc" },
      });
      return rows.map((row) => ({
        id: row.id,
        projectId: row.projectId,
        seller: row.seller,
        amount: row.amount,
        price: row.price,
        spread: row.spread,
      }));
    }

    return marketplaceOffers.filter((offer) => !projectId || offer.projectId === projectId);
  },
  async updateOffer(id: string, input: Partial<{ amount: number; price: number; spread: number }>) {
    if (hasDatabaseUrl()) {
      const row = await prisma.marketplaceOffer.update({
        where: { id },
        data: input,
      });
      return {
        id: row.id,
        projectId: row.projectId,
        seller: row.seller,
        amount: row.amount,
        price: row.price,
        spread: row.spread,
      };
    }

    const offer = marketplaceOffers.find((item) => String(item.id) === id);
    return offer ? { ...offer, ...input } : undefined;
  },
};

export const walletRepository = {
  async listRows() {
    if (hasDatabaseUrl()) {
      const rows = await prisma.walletEntry.findMany({
        include: { project: true },
        orderBy: { date: "desc" },
      });
      return rows.map((row) => ({
        project: row.project.name,
        units: row.units,
        value: row.value,
        action: toUiWalletAction(row.action),
        date: row.date.toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" }),
      }));
    }

    return walletRows;
  },
  series() {
    return portfolioSeries;
  },
};

export const buyerRepository = {
  async listUnits(status?: string) {
    if (hasDatabaseUrl()) {
      const rows = await prisma.buyerUnit.findMany({
        where: { status: status ? toDbUnitStatus(status) : undefined },
        include: { project: true },
        orderBy: [{ projectId: "asc" }, { unit: "asc" }],
      });
      return rows.map((row) => ({
        id: row.id,
        project: row.project.name,
        unit: row.unit,
        area: row.area,
        price: row.price,
        status: row.status,
      }));
    }

    return buyerUnits.filter((unit) => !status || unit.status === status);
  },
  async updateUnit(id: string, input: Partial<{ status: string; price: number; area: number }>) {
    if (hasDatabaseUrl()) {
      const row = await prisma.buyerUnit.update({
        where: { id },
        data: {
          status: input.status ? toDbUnitStatus(input.status) : undefined,
          price: input.price,
          area: input.area,
        },
        include: { project: true },
      });
      return {
        id: row.id,
        project: row.project.name,
        unit: row.unit,
        area: row.area,
        price: row.price,
        status: row.status,
      };
    }

    const unit = buyerUnits.find((item) => item.id === id);
    return unit ? { ...unit, ...input } : undefined;
  },
};

function mapDbProject(project: any) {
  return {
    id: project.id,
    name: project.name,
    district: project.district,
    address: project.address,
    floors: project.floors,
    units: project.units,
    targetCapital: project.targetCapital,
    raisedCapital: project.raisedCapital,
    roi: project.roi,
    durationMonths: project.durationMonths,
    minInvestment: project.minInvestment,
    status: toUiProjectStatus(project.status),
    referencePrice: project.referencePrice,
    lastOperation: project.lastOperation,
    ownerContribution: project.ownerContribution,
    presale: project.presale,
    debt: project.debt,
    description: project.description,
    timeline: project.timeline?.map((item: any) => [item.label, item.state]) ?? [],
  };
}

function mapDbParticipant(row: any): Participant {
  return {
    id: row.code,
    type: row.type,
    role: row.role,
    name: row.name,
    document: row.document,
    email: row.email,
    phone: row.phone,
    district: row.district ?? undefined,
    ticketTarget: row.ticketTarget ?? undefined,
    riskProfile: row.riskProfile ?? undefined,
    status: row.status,
    complianceNotes: row.complianceNotes,
    createdAt: row.createdAt.toISOString(),
  };
}

function toDbProjectStatus(status: string): DbProjectStatus {
  return (status === "En obra" ? "En_obra" : status) as DbProjectStatus;
}

function toUiProjectStatus(status: string) {
  return status === "En_obra" ? "En obra" : status;
}

function toDbUnitStatus(status: string): DbUnitStatus {
  return status as DbUnitStatus;
}

function toUiWalletAction(action: string) {
  if (action === "compra") return "Compra";
  if (action === "venta") return "Venta";
  return "Distribucion";
}
