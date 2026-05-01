const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const projects = [
  {
    id: "pueblo-libre-alameda",
    name: "Alameda Pueblo Libre",
    district: "Pueblo Libre",
    address: "Av. Bolivar, Pueblo Libre",
    floors: 7,
    units: 18,
    targetCapital: 520000,
    raisedCapital: 364000,
    roi: 18.5,
    durationMonths: 24,
    minInvestment: 1000,
    status: "Financiando",
    referencePrice: 112,
    lastOperation: 109,
    ownerContribution: 280000,
    presale: 430000,
    debt: 180000,
    description: "Desarrollo residencial boutique cercano a universidades, comercio y corredores de transporte urbano.",
    timeline: [
      ["Due diligence", "Completado"],
      ["Estructura legal", "Completado"],
      ["Capital privado", "En curso"],
      ["Licencia y preventa", "Siguiente"],
      ["Construccion", "Programado"],
    ],
  },
  {
    id: "magdalena-costa",
    name: "Costa Magdalena",
    district: "Magdalena",
    address: "Jr. Castilla, Magdalena del Mar",
    floors: 8,
    units: 22,
    targetCapital: 890000,
    raisedCapital: 623000,
    roi: 21,
    durationMonths: 30,
    minInvestment: 2500,
    status: "Preventa",
    referencePrice: 118,
    lastOperation: 121,
    ownerContribution: 410000,
    presale: 680000,
    debt: 340000,
    description: "Proyecto multifamiliar con enfoque en unidades compactas premium y alta absorcion de preventa.",
    timeline: [
      ["Due diligence", "Completado"],
      ["Anteproyecto", "Completado"],
      ["Preventa", "En curso"],
      ["Cierre financiero", "En curso"],
      ["Inicio de obra", "Programado"],
    ],
  },
  {
    id: "jesus-maria-parque",
    name: "Parque Jesus Maria",
    district: "Jesus Maria",
    address: "Calle Huiracocha, Jesus Maria",
    floors: 6,
    units: 14,
    targetCapital: 375000,
    raisedCapital: 213000,
    roi: 16,
    durationMonths: 20,
    minInvestment: 1000,
    status: "En_obra",
    referencePrice: 105,
    lastOperation: 103,
    ownerContribution: 230000,
    presale: 290000,
    debt: 120000,
    description: "Edificio eficiente de baja densidad con unidades familiares y ubicacion consolidada frente a areas verdes.",
    timeline: [
      ["Estructuracion", "Completado"],
      ["Capital semilla", "Completado"],
      ["Obra gruesa", "En curso"],
      ["Acabados", "Siguiente"],
      ["Entrega", "Programado"],
    ],
  },
];

async function main() {
  await prisma.walletEntry.deleteMany();
  await prisma.marketplaceOffer.deleteMany();
  await prisma.buyerUnit.deleteMany();
  await prisma.projectTimeline.deleteMany();
  await prisma.project.deleteMany();
  await prisma.participant.deleteMany();

  const owner = await prisma.participant.create({
    data: {
      code: "UC-P-1001",
      type: "natural",
      role: "owner",
      name: "Familia Rivas",
      document: "DNI 40122987",
      email: "propietario@demo.pe",
      phone: "+51 999 120 430",
      district: "Pueblo Libre",
      status: "verified",
      complianceNotes: ["Identidad validada", "Titularidad pendiente de partida literal actualizada"],
    },
  });

  const investor = await prisma.participant.create({
    data: {
      code: "UC-P-1002",
      type: "natural",
      role: "investor",
      name: "Inversor Privado 2841",
      document: "DNI 46810231",
      email: "inversor@demo.pe",
      phone: "+51 988 420 110",
      ticketTarget: 5000,
      riskProfile: "balanced",
      status: "verified",
      complianceNotes: ["Perfil de riesgo completo", "Declaracion de origen de fondos recibida"],
    },
  });

  await prisma.participant.create({
    data: {
      code: "UC-P-1003",
      type: "company",
      role: "legal_advisor",
      name: "Estudio Legal Estructura",
      document: "RUC 20601844321",
      email: "legal@demo.pe",
      phone: "+51 1 640 2300",
      status: "pending_review",
      complianceNotes: ["Revision de poderes en proceso"],
    },
  });

  for (const project of projects) {
    await prisma.project.create({
      data: {
        ...project,
        timeline: {
          create: project.timeline.map(([label, state], index) => ({ label, state, order: index + 1 })),
        },
      },
    });
  }

  await prisma.marketplaceOffer.createMany({
    data: [
      { projectId: "pueblo-libre-alameda", seller: "UC-2841", amount: 50, price: 109, spread: -2.7 },
      { projectId: "magdalena-costa", seller: "UC-1930", amount: 80, price: 121, spread: 2.5 },
      { projectId: "jesus-maria-parque", seller: "UC-7504", amount: 35, price: 103, spread: -1.9 },
      { projectId: "pueblo-libre-alameda", seller: "UC-6022", amount: 120, price: 114, spread: 1.8 },
    ],
  });

  await prisma.walletEntry.createMany({
    data: [
      { participantId: investor.id, projectId: "pueblo-libre-alameda", units: 130, value: 14560, action: "compra", date: new Date("2026-03-12") },
      { participantId: investor.id, projectId: "magdalena-costa", units: 85, value: 10030, action: "distribucion", date: new Date("2026-04-03") },
      { participantId: investor.id, projectId: "jesus-maria-parque", units: 60, value: 6300, action: "venta", date: new Date("2026-04-22") },
    ],
  });

  await prisma.buyerUnit.createMany({
    data: [
      { projectId: "pueblo-libre-alameda", unit: "602", area: 68, price: 112000, status: "Disponible" },
      { projectId: "magdalena-costa", unit: "704", area: 54, price: 103000, status: "Reservado" },
      { projectId: "jesus-maria-parque", unit: "301", area: 82, price: 139000, status: "Disponible" },
      { projectId: "magdalena-costa", unit: "203", area: 46, price: 89000, status: "Disponible" },
    ],
  });

  console.log(`Seed complete for ${projects.length} projects, owner ${owner.code}, investor ${investor.code}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
