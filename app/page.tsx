import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, FileSearch, HandCoins, Landmark, LineChart, ShieldCheck, Users } from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { UrbaniaLogo } from "@/components/brand/urbania-logo";
import { MetricCard } from "@/components/metric-card";
import { Button } from "@/components/ui/button";

const steps = [
  ["Evaluacion", "Analisis legal, urbano y financiero del inmueble."],
  ["Estructuracion", "Vehiculo privado, reglas internas y documentos del proyecto."],
  ["Capital", "Aporte de propietario, inversores privados, preventa y deuda si aplica."],
  ["Gestion", "Seguimiento profesional de hitos, presupuesto y avance comercial."],
  ["Mercado privado", "Referencia interna para transferencias entre usuarios verificados."],
];

export default function HomePage() {
  return (
    <div className="soft-grid">
      <section className="section-shell grid min-h-[calc(100vh-64px)] items-center gap-10 py-16 lg:grid-cols-[1.08fr_.92fr]">
        <AnimatedSection>
          <UrbaniaLogo className="mb-8" />
          <p className="text-sm font-semibold tracking-[0.22em] text-[#ffd56a]">PROPTECH / FINTECH INMOBILIARIA</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-white md:text-6xl">
            Convierte una propiedad subutilizada en un desarrollo inmobiliario financiado por capital privado.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            URBANIA CAPITAL S.A. estructura, financia y gestiona proyectos inmobiliarios con trazabilidad digital, inversion fraccionada y seguimiento profesional.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/simulador">Evaluar propiedad <ArrowRight size={18} /></Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="/proyectos">Ver oportunidades</Link>
            </Button>
          </div>
        </AnimatedSection>
        <AnimatedSection className="glass rounded-lg p-6">
          <div className="brand-band flex aspect-[4/3] items-center justify-center rounded-lg border border-white/10">
            <div className="scale-150">
              <UrbaniaLogo />
            </div>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3">
            {["Due diligence", "Capital privado", "Preventa"].map((item) => (
              <div key={item} className="rounded-md border border-white/10 bg-white/7 p-3 text-sm text-slate-200">{item}</div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      <AnimatedSection className="section-shell grid gap-4 py-10 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Inversion desde" value="USD 1,000" detail="Tickets privados accesibles" />
        <MetricCard label="Proyectos" value="6-8 pisos" detail="Edificios urbanos compactos" />
        <MetricCard label="Mercado" value="Privado interno" detail="Solo usuarios verificados" />
        <MetricCard label="Seguimiento" value="Digital" detail="Hitos, documentos y avance" />
      </AnimatedSection>

      <AnimatedSection className="section-shell py-14">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-[#ffd56a]">COMO FUNCIONA</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Una estructura ordenada para activos inmobiliarios privados</h2>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-5">
          {steps.map(([title, copy], index) => (
            <div key={title} className="glass rounded-lg p-5">
              <span className="text-sm font-semibold text-[#ffd56a]">0{index + 1}</span>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{copy}</p>
            </div>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="section-shell grid gap-5 py-14 lg:grid-cols-3">
        {[
          [Landmark, "Propietarios", "Tu propiedad se transforma en un activo inmobiliario desarrollado profesionalmente."],
          [HandCoins, "Inversores", "Acceso a participaciones digitales internas con informacion, documentos y valor de referencia."],
          [Building2, "Compradores", "Unidades en preventa con seguimiento comercial y estado claro de separacion."],
        ].map(([Icon, title, copy]) => {
          const IconComponent = Icon as typeof Landmark;
          return (
            <div key={String(title)} className="glass rounded-lg p-6">
              <IconComponent className="text-[#ECAD0A]" size={28} />
              <h3 className="mt-6 text-xl font-semibold text-white">{String(title)}</h3>
              <p className="mt-3 leading-7 text-slate-300">{String(copy)}</p>
            </div>
          );
        })}
      </AnimatedSection>

      <section className="border-t border-white/10 bg-[#04111c]/70 py-10">
        <div className="section-shell grid gap-6 md:grid-cols-[1fr_auto]">
          <div>
            <h2 className="text-lg font-semibold text-white">URBANIA CAPITAL S.A.</h2>
            <p className="mt-2 text-sm text-slate-400">Plataforma privada de estructuracion y gestion de oportunidades inmobiliarias.</p>
          </div>
          <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
            <span className="flex items-center gap-2"><ShieldCheck size={16} /> Inversion con riesgo</span>
            <span className="flex items-center gap-2"><LineChart size={16} /> Cifras estimadas</span>
            <span className="flex items-center gap-2"><FileSearch size={16} /> Liquidez no garantizada</span>
          </div>
        </div>
      </section>
    </div>
  );
}
