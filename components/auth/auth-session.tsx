"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LogIn, LogOut, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

type Session = {
  token: string;
  user: {
    name: string;
    email: string;
    role: string;
  };
};

export function AuthSession() {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const raw = window.localStorage.getItem("urbania_session");
    if (raw) setSession(JSON.parse(raw));
  }, []);

  function logout() {
    window.localStorage.removeItem("urbania_session");
    setSession(null);
    window.dispatchEvent(new Event("urbania-session-change"));
  }

  if (session) {
    return (
      <div className="flex items-center gap-2">
        <div className="hidden text-right sm:block">
          <p className="text-xs font-semibold text-white">{session.user.name}</p>
          <p className="text-xs capitalize text-slate-400">{session.user.role}</p>
        </div>
        <Button variant="ghost" size="icon" onClick={logout} aria-label="Cerrar sesion">
          <LogOut size={18} />
        </Button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Button asChild variant="ghost" size="sm">
        <Link href="/login"><LogIn size={16} /> Login</Link>
      </Button>
      <Button asChild size="sm">
        <Link href="/registro"><UserPlus size={16} /> Registro</Link>
      </Button>
    </div>
  );
}
