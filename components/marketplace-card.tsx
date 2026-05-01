import { Button } from "@/components/ui/button";
import { currency } from "@/lib/utils";

export function MarketplaceCard({
  project,
  seller,
  amount,
  price,
  spread,
}: {
  project: string;
  seller: string;
  amount: number;
  price: number;
  spread: number;
}) {
  return (
    <div className="glass rounded-lg p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Vendedor anonimizado {seller}</p>
          <h3 className="mt-2 text-lg font-semibold text-white">{project}</h3>
        </div>
        <span className={spread < 0 ? "text-emerald-200" : "text-[#ffd56a]"}>
          {spread > 0 ? "+" : ""}{spread}%
        </span>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-md border border-white/10 bg-white/5 p-3">
          <p className="text-slate-400">Cantidad</p>
          <p className="mt-2 font-semibold text-white">{amount} participaciones</p>
        </div>
        <div className="rounded-md border border-white/10 bg-white/5 p-3">
          <p className="text-slate-400">Precio unitario</p>
          <p className="mt-2 font-semibold text-white">{currency(price)}</p>
        </div>
      </div>
      <Button className="mt-5 w-full">Comprar oferta</Button>
    </div>
  );
}
