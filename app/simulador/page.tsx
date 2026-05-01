"use client";

import { useState } from "react";
import { SimulationResult } from "@/components/simulation-result";
import { Button } from "@/components/ui/button";

export default function SimulatorPage() {
  const [area, setArea] = useState(360);
  const [district, setDistrict] = useState("Pueblo Libre");

  return (
    <div className="section-shell py-10">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold text-[#ffd56a]">SIMULADOR PARA PROPIETARIOS</p>
        <h1 className="mt-2 text-3xl font-semibold text-white md:text-4xl">Evalua el potencial inmobiliario de una propiedad subutilizada</h1>
        <p className="mt-4 leading-7 text-slate-300">Modelo preliminar con supuestos conservadores para iniciar una conversacion profesional.</p>
      </div>
      <div className="grid gap-6 xl:grid-cols-[420px_1fr]">
        <form className="glass rounded-lg p-6">
          <div className="space-y-5">
            <label className="block">
              <span className="text-sm text-slate-300">Direccion</span>
              <input className="mt-2 w-full rounded-md border border-white/10 bg-white/8 px-3 py-3 text-white outline-none focus:border-[#ECAD0A]" defaultValue="Av. principal 1240" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Distrito</span>
              <select value={district} onChange={(e) => setDistrict(e.target.value)} className="mt-2 w-full rounded-md border border-white/10 bg-[#0A2137] px-3 py-3 text-white outline-none focus:border-[#ECAD0A]">
                <option>Pueblo Libre</option>
                <option>Magdalena</option>
                <option>Jesus Maria</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Area m2</span>
              <input value={area} onChange={(e) => setArea(Number(e.target.value))} type="number" min={180} max={900} className="mt-2 w-full rounded-md border border-white/10 bg-white/8 px-3 py-3 text-white outline-none focus:border-[#ECAD0A]" />
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Zonificacion estimada</span>
              <select className="mt-2 w-full rounded-md border border-white/10 bg-[#0A2137] px-3 py-3 text-white outline-none focus:border-[#ECAD0A]">
                <option>Residencial densidad media</option>
                <option>Residencial densidad alta</option>
                <option>Comercio zonal compatible</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm text-slate-300">Estado del inmueble</span>
              <select className="mt-2 w-full rounded-md border border-white/10 bg-[#0A2137] px-3 py-3 text-white outline-none focus:border-[#ECAD0A]">
                <option>Casa antigua habitable</option>
                <option>Terreno libre</option>
                <option>Casa para demolicion</option>
              </select>
            </label>
          </div>
          <Button type="button" className="mt-6 w-full">Actualizar estimacion</Button>
          <p className="mt-4 text-xs leading-5 text-slate-400">Las cifras son referenciales y no constituyen oferta, garantia de rentabilidad ni recomendacion de inversion.</p>
        </form>
        <SimulationResult area={area} district={district} />
      </div>
    </div>
  );
}
