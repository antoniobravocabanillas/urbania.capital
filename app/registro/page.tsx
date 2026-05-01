import Link from "next/link";
import { ArrowRight, FileCheck2, LockKeyhole, UserRoundCheck } from "lucide-react";
import { RegisterForm } from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <div className="section-shell grid gap-8 py-10 xl:grid-cols-[1fr_540px]">
      <section className="flex flex-col justify-center">
        <p className="text-sm font-semibold text-[#ffd56a]">ONBOARDING PRIVADO</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-white md:text-5xl">Registro de integrantes para operar dentro de URBANIA CAPITAL S.A.</h1>
        <p className="mt-5 max-w-2xl leading-8 text-slate-300">
          Cada integrante crea una cuenta y un expediente. Luego se valida identidad, rol, documentos y permisos antes de invertir, aportar propiedad, separar unidades o revisar contratos.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            [UserRoundCheck, "Cuenta", "Usuario y rol operativo."],
            [FileCheck2, "Expediente", "Documentos y validaciones."],
            [LockKeyhole, "Acceso", "Permisos por participante."],
          ].map(([Icon, title, copy]) => {
            const IconComponent = Icon as typeof UserRoundCheck;
            return (
              <div key={String(title)} className="glass rounded-lg p-5">
                <IconComponent className="text-[#ECAD0A]" />
                <h3 className="mt-4 font-semibold text-white">{String(title)}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{String(copy)}</p>
              </div>
            );
          })}
        </div>
        <Link href="/login" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#ffd56a]">
          Ya tengo acceso privado <ArrowRight size={16} />
        </Link>
      </section>
      <RegisterForm />
    </div>
  );
}
