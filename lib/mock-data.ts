export type ProjectStatus = "Estructuracion" | "Financiando" | "En obra" | "Preventa";

export const projects = [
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
    status: "Financiando" as ProjectStatus,
    referencePrice: 112,
    lastOperation: 109,
    ownerContribution: 280000,
    presale: 430000,
    debt: 180000,
    description:
      "Desarrollo residencial boutique cercano a universidades, comercio y corredores de transporte urbano.",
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
    status: "Preventa" as ProjectStatus,
    referencePrice: 118,
    lastOperation: 121,
    ownerContribution: 410000,
    presale: 680000,
    debt: 340000,
    description:
      "Proyecto multifamiliar con enfoque en unidades compactas premium y alta absorcion de preventa.",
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
    status: "En obra" as ProjectStatus,
    referencePrice: 105,
    lastOperation: 103,
    ownerContribution: 230000,
    presale: 290000,
    debt: 120000,
    description:
      "Edificio eficiente de baja densidad con unidades familiares y ubicacion consolidada frente a areas verdes.",
    timeline: [
      ["Estructuracion", "Completado"],
      ["Capital semilla", "Completado"],
      ["Obra gruesa", "En curso"],
      ["Acabados", "Siguiente"],
      ["Entrega", "Programado"],
    ],
  },
];

export const marketplaceOffers = [
  { id: 1, projectId: "pueblo-libre-alameda", seller: "UC-2841", amount: 50, price: 109, spread: -2.7 },
  { id: 2, projectId: "magdalena-costa", seller: "UC-1930", amount: 80, price: 121, spread: 2.5 },
  { id: 3, projectId: "jesus-maria-parque", seller: "UC-7504", amount: 35, price: 103, spread: -1.9 },
  { id: 4, projectId: "pueblo-libre-alameda", seller: "UC-6022", amount: 120, price: 114, spread: 1.8 },
];

export const portfolioSeries = [
  { month: "Ene", value: 12000 },
  { month: "Feb", value: 12750 },
  { month: "Mar", value: 13620 },
  { month: "Abr", value: 14280 },
  { month: "May", value: 15410 },
  { month: "Jun", value: 16840 },
];

export const walletRows = [
  { project: "Alameda Pueblo Libre", units: 130, value: 14560, action: "Compra", date: "12 Mar 2026" },
  { project: "Costa Magdalena", units: 85, value: 10030, action: "Distribucion", date: "03 Abr 2026" },
  { project: "Parque Jesus Maria", units: 60, value: 6300, action: "Venta", date: "22 Abr 2026" },
];

export const buyerUnits = [
  { id: "unit-pl-602", project: "Alameda Pueblo Libre", unit: "602", area: 68, price: 112000, status: "Disponible" },
  { id: "unit-mg-704", project: "Costa Magdalena", unit: "704", area: 54, price: 103000, status: "Reservado" },
  { id: "unit-jm-301", project: "Parque Jesus Maria", unit: "301", area: 82, price: 139000, status: "Disponible" },
  { id: "unit-mg-203", project: "Costa Magdalena", unit: "203", area: 46, price: 89000, status: "Disponible" },
];
