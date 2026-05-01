"use client";

import { useEffect, useState } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { portfolioSeries } from "@/lib/mock-data";
import { currency } from "@/lib/utils";

export function PortfolioChart() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="h-80">
      {mounted ? (
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={portfolioSeries} margin={{ left: 0, right: 10, top: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="portfolio" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ECAD0A" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#ECAD0A" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
            <XAxis dataKey="month" stroke="#9fb0bd" tickLine={false} axisLine={false} />
            <YAxis stroke="#9fb0bd" tickLine={false} axisLine={false} tickFormatter={(v) => `$${Number(v) / 1000}k`} />
            <Tooltip formatter={(value) => currency(Number(value))} contentStyle={{ background: "#071522", border: "1px solid rgba(255,255,255,.12)", color: "#fff" }} />
            <Area type="monotone" dataKey="value" stroke="#ECAD0A" fill="url(#portfolio)" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      ) : (
        <div className="h-full rounded-md border border-white/10 bg-white/5" />
      )}
    </div>
  );
}
