import { cn } from "@/lib/utils";

const styles: Record<string, string> = {
  Estructuracion: "bg-sky-400/12 text-sky-200 border-sky-300/20",
  Financiando: "bg-[#ECAD0A]/14 text-[#ffd56a] border-[#ECAD0A]/30",
  "En obra": "bg-emerald-400/12 text-emerald-200 border-emerald-300/20",
  Preventa: "bg-violet-400/12 text-violet-200 border-violet-300/20",
  Disponible: "bg-emerald-400/12 text-emerald-200 border-emerald-300/20",
  Reservado: "bg-white/10 text-slate-300 border-white/15",
};

export function StatusBadge({ status, className }: { status: string; className?: string }) {
  return (
    <span className={cn("rounded-full border px-3 py-1 text-xs font-semibold", styles[status] ?? styles.Disponible, className)}>
      {status}
    </span>
  );
}
