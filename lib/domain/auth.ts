import { createParticipant, participantSeeds } from "@/lib/domain/participants";
import type { ParticipantInput, ParticipantRole, UserRole } from "@/lib/domain/types";

export type RegisterInput = ParticipantInput & {
  password: string;
  acceptTerms: boolean;
};

export type LoginInput = {
  email: string;
  password: string;
};

const demoUsers = [
  {
    id: "UC-U-1002",
    email: "inversor@demo.pe",
    password: "Urbania123",
    role: "investor" as UserRole,
    name: "Inversor Privado 2841",
    participantId: "UC-P-1002",
  },
  {
    id: "UC-U-1001",
    email: "propietario@demo.pe",
    password: "Urbania123",
    role: "owner" as UserRole,
    name: "Familia Rivas",
    participantId: "UC-P-1001",
  },
  {
    id: "UC-U-0001",
    email: "admin@urbania.capital",
    password: "UrbaniaAdmin123",
    role: "admin" as UserRole,
    name: "Administrador Urbania",
    participantId: null,
  },
];

export function registerUser(input: RegisterInput) {
  const errors = validateAuthInput(input);
  if (errors.length > 0) {
    return { ok: false, errors };
  }

  const { password: _password, acceptTerms: _acceptTerms, ...participantInput } = input;
  const participant = createParticipant(participantInput);
  const user = {
    id: `UC-U-${Math.floor(1000 + Math.random() * 9000)}`,
    email: input.email,
    name: input.name,
    role: input.role,
    participantId: participant.id,
  };

  return {
    ok: true,
    user,
    participant,
    nextStep: getOnboardingStep(input.role),
    token: createDemoToken(user.id),
  };
}

export function loginUser(input: LoginInput) {
  const user = demoUsers.find((item) => item.email.toLowerCase() === input.email.toLowerCase());

  if (!user || user.password !== input.password) {
    return {
      ok: false,
      errors: ["Credenciales invalidas. Usa admin@urbania.capital / UrbaniaAdmin123 para administrar."],
    };
  }

  const participant = user.participantId ? participantSeeds.find((item) => item.id === user.participantId) : null;

  return {
    ok: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      participantId: user.participantId,
    },
    participant,
    token: createDemoToken(user.id),
  };
}

function validateAuthInput(input: RegisterInput) {
  const errors: string[] = [];

  if (!input.acceptTerms) errors.push("Debes aceptar las reglas del mercado privado y tratamiento de datos.");
  if (input.password.length < 8) errors.push("La contrasena debe tener minimo 8 caracteres.");
  if (!input.email.includes("@")) errors.push("Correo invalido.");
  if (input.role === "investor" && (!input.ticketTarget || input.ticketTarget < 1000)) errors.push("El ticket minimo es USD 1,000.");

  return errors;
}

function getOnboardingStep(role: ParticipantRole) {
  if (role === "owner") return "Subir partida registral, HR/PU y documentos del inmueble.";
  if (role === "investor") return "Completar perfil de riesgo y declaracion de origen de fondos.";
  if (role === "buyer") return "Seleccionar unidad de interes y validar datos de separacion.";
  return "Validar documentos societarios y alcance profesional.";
}

function createDemoToken(userId: string) {
  return `demo_${userId}_${Date.now()}`;
}
