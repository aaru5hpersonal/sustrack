"use client";

import { useMemo, useState } from "react";
import { EMISSION_FACTORS } from "@/lib/factors";
import type { ActivityType, LogEntry } from "@/lib/types";
import { saveLog } from "@/lib/storage";

export default function CalculatorPage() {
  const [activity, setActivity] = useState<ActivityType>("car");
  const [amount, setAmount] = useState<number>(10);

  const factor = EMISSION_FACTORS[activity];
  const emissions = useMemo(() => Number((amount * factor).toFixed(2)), [amount, factor]);

  function handleSave() {
    const entry: LogEntry = {
      id: crypto.randomUUID(),
      activity,
      amount,
      emissionsKg: emissions,
      createdAt: new Date().toISOString(),
    };
    saveLog(entry);
  }

  return (
    <div className="grid gap-6 max-w-xl">
      <h1 className="text-2xl font-semibold">Quick Carbon Calculator</h1>
      <p className="text-sm text-black/70 dark:text-white/70">
        Select an activity and enter an amount. Factors are illustrative only.
      </p>

      <div className="grid gap-4">
        <label className="grid gap-2">
          <span className="text-sm">Activity</span>
          <select
            className="rounded-md border bg-transparent p-2"
            value={activity}
            onChange={(e) => setActivity(e.target.value as ActivityType)}
          >
            <option value="car">Car travel (km)</option>
            <option value="flight">Flight (passenger‑km)</option>
            <option value="electricity">Electricity (kWh)</option>
            <option value="meat">Beef consumption (kg)</option>
            <option value="waste">Waste to landfill (kg)</option>
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm">Amount</span>
          <input
            type="number"
            inputMode="decimal"
            className="rounded-md border bg-transparent p-2"
            value={amount}
            min={0}
            step={0.1}
            onChange={(e) => setAmount(Number(e.target.value))}
          />
        </label>

        <div className="rounded-md border p-4">
          <div className="text-sm">Estimated emissions</div>
          <div className="text-2xl font-semibold">{emissions} kg CO₂e</div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-md border px-4 py-2 hover:bg-black/[.04] dark:hover:bg-white/[.06]"
            onClick={handleSave}
          >
            Save to log
          </button>
        </div>
      </div>
    </div>
  );
}
