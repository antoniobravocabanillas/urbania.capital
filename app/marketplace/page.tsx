import { MarketplaceCard } from "@/components/marketplace-card";
import { marketplaceOffers, projects } from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export default function MarketplacePage() {
  return (
    <div className="section-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold text-[#ffd56a]">MERCADO PRIVADO</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Tablon de ofertas internas</h1>
        <p className="mt-4 max-w-2xl leading-7 text-slate-300">Transferencias simples entre usuarios verificados, con precio de referencia y reglas privadas.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="grid gap-4 md:grid-cols-2">
          {marketplaceOffers.map((offer) => {
            const project = projects.find((item) => item.id === offer.projectId)!;
            return <MarketplaceCard key={offer.id} project={project.name} seller={offer.seller} amount={offer.amount} price={offer.price} spread={offer.spread} />;
          })}
        </div>
        <aside className="glass rounded-lg p-6">
          <p className="text-sm text-slate-400">Valor de referencia promedio</p>
          <p className="mt-2 text-3xl font-semibold text-white">{currency(112)}</p>
          <p className="mt-6 text-sm text-slate-400">Ultima operacion</p>
          <p className="mt-2 text-xl font-semibold text-white">{currency(109)} / participacion</p>
          <div className="mt-7 rounded-md border border-[#ECAD0A]/25 bg-[#ECAD0A]/8 p-4">
            <p className="font-semibold text-[#ffd56a]">Reglas</p>
            <div className="mt-3 space-y-2 text-sm leading-6 text-slate-300">
              <p>No garantiza liquidez.</p>
              <p>Solo usuarios verificados.</p>
              <p>Las operaciones requieren validacion documental.</p>
              <p>El valor de referencia no es promesa de precio futuro.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
