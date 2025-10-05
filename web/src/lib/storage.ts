import type { LogEntry } from "./types";

const STORAGE_KEY = "carbon-tracker/logs";

export function getLogs(): LogEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as LogEntry[]) : [];
  } catch {
    return [];
  }
}

export function saveLog(entry: LogEntry): void {
  if (typeof window === "undefined") return;
  const logs = getLogs();
  logs.unshift(entry);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function clearLogs(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
