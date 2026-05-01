"use client";

import { useEffect, useState } from "react";
import { Pie, PieChart, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { currency } from "@/lib/utils";

const colors = ["#ECAD0A", "#4BA3C3", "#73D2DE", "#9AD29A"];

export function FinancialBreakdown({
  owner,
  investors,
  presale,
  debt,
}: {
  owner: number;
  investors: number;
  presale: number;
  debt: number;
}) {
  const [mounted, setMounted] = useState(false);
  const data = [
    { name: "Propietario", value: owner },
    { name: "Inversores", value: investors },
    { name: "Preventa", value: presale },
    { name: "Deuda", value: debt },
  ];

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <div className="h-64">
        {mounted ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <PieChart>
              <Pie data={data} dataKey="value" nameKey="name" innerRadius={56} outerRadius={92} paddingAngle={3}>
                {data.map((entry, index) => <Cell key={entry.name} fill={colors[index]} />)}
              </Pie>
              <Tooltip formatter={(value) => currency(Number(value))} contentStyle={{ background: "#071522", border: "1px solid rgba(255,255,255,.12)", color: "#fff" }} />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="h-full rounded-md border border-white/10 bg-white/5" />
        )}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {data.map((item, index) => (
          <div key={item.name} className="rounded-md border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[index] }} />
              {item.name}
            </div>
            <p className="mt-2 text-xl font-semibold text-white">{currency(item.value)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
