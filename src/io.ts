import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import type { Scorecard, Task } from "./types.js";

export function loadTasks(path: string): Task[] {
  const raw = readFileSync(path, "utf8");
  if (!raw.trim()) {
    throw new Error("tasks file must not be empty");
  }
  const data = JSON.parse(raw) as Task[];
  if (!Array.isArray(data)) {
    throw new Error("tasks file must contain an array");
  }
  if (data.length === 0) {
    throw new Error("tasks file must contain at least one task");
  }
  return data;
}

export function writeScorecard(path: string, scorecard: Scorecard): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(scorecard, null, 2)}\n`, "utf8");
}

export function loadScorecard(path: string): Scorecard {
  return JSON.parse(readFileSync(path, "utf8")) as Scorecard;
}
