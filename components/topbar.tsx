import Link from "next/link";
import { Bell, Search, ShieldCheck } from "lucide-react";
import { AuthSession } from "@/components/auth/auth-session";
import { Button } from "@/components/ui/button";

export function Topbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#061522]/82 backdrop-blur-xl">
      <div className="flex min-h-16 items-center justify-between gap-4 px-4 lg:px-8">
        <Link href="/" className="flex items-center gap-3 lg:hidden">
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[#ECAD0A] text-[#071522] font-black">U</span>
          <span className="text-sm font-semibold tracking-[0.14em]">URBANIA</span>
        </Link>
        <div className="hidden items-center gap-3 rounded-md border border-white/10 bg-white/6 px-3 py-2 text-sm text-slate-400 md:flex">
          <Search size={16} />
          Buscar proyecto, distrito o documento
        </div>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-100 sm:flex">
            <ShieldCheck size={14} />
            Usuario verificado
          </div>
          <Button variant="ghost" size="icon" aria-label="Notificaciones">
            <Bell size={18} />
          </Button>
          <AuthSession />
        </div>
      </div>
    </header>
  );
}
