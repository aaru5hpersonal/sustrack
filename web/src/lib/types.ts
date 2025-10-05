export type ActivityType = "car" | "flight" | "electricity" | "meat" | "waste";

export interface LogEntry {
  id: string;
  activity: ActivityType;
  amount: number;
  emissionsKg: number;
  createdAt: string; // ISO timestamp
}
