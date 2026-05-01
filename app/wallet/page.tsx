import { ArrowDownLeft, ArrowUpRight, CircleDollarSign } from "lucide-react";
import { MetricCard } from "@/components/metric-card";
import { walletRows } from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export default function WalletPage() {
  return (
    <div className="section-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold text-[#ffd56a]">WALLET INTERNO</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Participaciones digitales internas</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-300">Registro operativo interno de compras, ventas y distribuciones. No usa lenguaje ni infraestructura crypto.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <MetricCard label="Participaciones" value="275" detail="En 3 proyectos" />
        <MetricCard label="Valor actual" value="USD 30,890" detail="Valor de referencia" />
        <MetricCard label="Historial" value="18 movimientos" detail="Compras, ventas y distribuciones" />
      </div>
      <section className="glass mt-6 overflow-hidden rounded-lg">
        <div className="border-b border-white/10 p-5">
          <h2 className="text-xl font-semibold text-white">Historial</h2>
        </div>
        <div className="divide-y divide-white/10">
          {walletRows.map((row) => {
            const Icon = row.action === "Compra" ? ArrowDownLeft : row.action === "Venta" ? ArrowUpRight : CircleDollarSign;
            return (
              <div key={`${row.project}-${row.date}`} className="grid gap-4 p-5 md:grid-cols-[1fr_120px_140px_120px] md:items-center">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white/8 text-[#ECAD0A]"><Icon size={18} /></span>
                  <div>
                    <p className="font-semibold text-white">{row.project}</p>
                    <p className="text-sm text-slate-400">{row.date}</p>
                  </div>
                </div>
                <p className="text-slate-300">{row.units} unidades</p>
                <p className="font-semibold text-white">{currency(row.value)}</p>
                <p className="text-sm text-slate-300">{row.action}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
