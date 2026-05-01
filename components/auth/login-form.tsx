"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";
import { Loader2, LogIn, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("inversor@demo.pe");
  const [password, setPassword] = useState("Urbania123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const payload = await response.json();

    if (!response.ok) {
      setError(payload.error?.details?.[0] ?? "No se pudo iniciar sesion.");
      setLoading(false);
      return;
    }

    window.localStorage.setItem("urbania_session", JSON.stringify({ token: payload.data.token, user: payload.data.user }));
    window.dispatchEvent(new Event("urbania-session-change"));
    setLoading(false);
    router.push("/dashboard");
  }

  return (
    <div className="glass rounded-lg p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-[#ffd56a]">LOGIN</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Acceso privado</h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Usa las credenciales demo o registra un nuevo integrante desde el flujo de alta.
          </p>
        </div>
        <ShieldCheck className="text-[#ECAD0A]" />
      </div>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="text-sm text-slate-300">Correo</span>
          <input className="input mt-2" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="block">
          <span className="text-sm text-slate-300">Contrasena</span>
          <input className="input mt-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
      </div>

      <div className="mt-5 rounded-md border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
        <p className="font-semibold text-white">Credenciales demo</p>
        <p className="mt-2">Admin: admin@urbania.capital / UrbaniaAdmin123</p>
        <p>Inversor: inversor@demo.pe / Urbania123</p>
        <p>Propietario: propietario@demo.pe / Urbania123</p>
      </div>

      {error ? <p className="mt-4 rounded-md border border-red-300/20 bg-red-400/10 p-3 text-sm text-red-100">{error}</p> : null}

      <Button onClick={submit} disabled={loading} className="mt-6 w-full" size="lg">
        {loading ? <Loader2 className="animate-spin" size={18} /> : <LogIn size={18} />}
        Ingresar
      </Button>

      <p className="mt-5 text-center text-sm text-slate-400">
        No tienes cuenta? <Link href="/registro" className="font-semibold text-[#ffd56a]">Crear registro</Link>
      </p>
    </div>
  );
}
