"use client";

import { useEffect, useMemo, useState } from "react";
import { getLogs, clearLogs } from "@/lib/storage";
import type { LogEntry } from "@/lib/types";

export default function DashboardPage() {
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    setLogs(getLogs());
  }, []);

  const total = useMemo(
    () => logs.reduce((sum, l) => sum + l.emissionsKg, 0).toFixed(2),
    [logs]
  );

  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Your Dashboard</h1>
        <button
          type="button"
          className="rounded-md border px-3 py-2 text-sm hover:bg-black/[.04] dark:hover:bg-white/[.06]"
          onClick={() => {
            clearLogs();
            setLogs([]);
          }}
        >
          Clear all
        </button>
      </div>

      <div className="rounded-md border p-4 grid gap-1">
        <div className="text-sm">Total emissions logged</div>
        <div className="text-3xl font-semibold">{total} kg CO₂e</div>
      </div>

      <div className="rounded-md border p-4 overflow-auto">
        <table className="w-full text-sm">
          <thead className="text-left">
            <tr>
              <th className="p-2">Date</th>
              <th className="p-2">Activity</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Emissions (kg CO₂e)</th>
            </tr>
          </thead>
          <tbody>
            {logs.length === 0 && (
              <tr>
                <td colSpan={4} className="p-2 text-black/60 dark:text-white/60">
                  No logs yet. Add some from the Calculator.
                </td>
              </tr>
            )}
            {logs.map((l) => (
              <tr key={l.id} className="border-t">
                <td className="p-2">{new Date(l.createdAt).toLocaleString()}</td>
                <td className="p-2 capitalize">{l.activity}</td>
                <td className="p-2">{l.amount}</td>
                <td className="p-2">{l.emissionsKg.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
