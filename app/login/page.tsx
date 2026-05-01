import Link from "next/link";
import { ArrowRight, BadgeCheck, KeyRound, ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <div className="section-shell grid gap-8 py-10 xl:grid-cols-[1fr_500px]">
      <section className="flex flex-col justify-center">
        <p className="text-sm font-semibold text-[#ffd56a]">ACCESO</p>
        <h1 className="mt-3 text-4xl font-semibold leading-tight text-white md:text-5xl">Login para participantes verificados y expedientes en revision.</h1>
        <p className="mt-5 max-w-2xl leading-8 text-slate-300">
          El acceso identifica al integrante, carga su rol y habilita las zonas privadas de la plataforma: dashboard, wallet, marketplace, propietario o comprador.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            [KeyRound, "Credenciales", "Correo y contrasena."],
            [BadgeCheck, "Rol", "Permisos segun participante."],
            [ShieldCheck, "Validacion", "Operacion sujeta a compliance."],
          ].map(([Icon, title, copy]) => {
            const IconComponent = Icon as typeof KeyRound;
            return (
              <div key={String(title)} className="glass rounded-lg p-5">
                <IconComponent className="text-[#ECAD0A]" />
                <h3 className="mt-4 font-semibold text-white">{String(title)}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{String(copy)}</p>
              </div>
            );
          })}
        </div>
        <Link href="/registro" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#ffd56a]">
          Crear nuevo integrante <ArrowRight size={16} />
        </Link>
      </section>
      <LoginForm />
    </div>
  );
}
