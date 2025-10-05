import type { ActivityType } from "./types";

// kg CO2e per unit (illustrative; varies by region/source)
export const EMISSION_FACTORS: Record<ActivityType, number> = {
  car: 0.192, // per km
  flight: 0.255, // per passenger-km
  electricity: 0.233, // per kWh
  meat: 27.0, // per kg of beef
  waste: 0.5, // per kg
};
