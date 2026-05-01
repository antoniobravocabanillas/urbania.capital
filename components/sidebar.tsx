"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, ChartNoAxesCombined, Home, Landmark, LayoutDashboard, LogIn, Store, UserPlus, UserRound, UsersRound, Wallet } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/registro", label: "Registro", icon: UserPlus },
  { href: "/login", label: "Login", icon: LogIn },
  { href: "/simulador", label: "Simulador", icon: ChartNoAxesCombined },
  { href: "/proyectos", label: "Proyectos", icon: Building2 },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/marketplace", label: "Mercado", icon: Store },
  { href: "/participantes", label: "Participantes", icon: UsersRound },
  { href: "/propietario", label: "Propietario", icon: Landmark },
  { href: "/compradores", label: "Compradores", icon: UserRound },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 shrink-0 border-r border-white/10 bg-[#061522]/92 px-5 py-6 lg:block">
      <Link href="/" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-[#ECAD0A] text-[#071522]">
          <Landmark size={21} />
        </div>
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-white">URBANIA</p>
          <p className="text-xs text-slate-400">CAPITAL S.A.</p>
        </div>
      </Link>
      <nav className="mt-9 space-y-1">
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-3 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white",
                active && "bg-white/10 text-white shadow-inner",
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-10 rounded-lg border border-[#ECAD0A]/25 bg-[#ECAD0A]/8 p-4">
        <p className="text-sm font-semibold text-[#ffd56a]">Plataforma privada</p>
        <p className="mt-2 text-xs leading-5 text-slate-300">
          Participaciones digitales internas. Cifras estimadas sujetas a evaluacion profesional.
        </p>
      </div>
    </aside>
  );
}
