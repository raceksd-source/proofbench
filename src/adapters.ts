import { readFileSync } from "node:fs";
import type { AgentAdapter, Task } from "./types.js";

export class ReplayAdapter implements AgentAdapter {
  constructor(private readonly answers: Map<string, string>) {}

  static fromFile(path: string): ReplayAdapter {
    const raw = JSON.parse(readFileSync(path, "utf8")) as Record<string, string>;
    return new ReplayAdapter(new Map(Object.entries(raw)));
  }

  async answer(task: Task): Promise<string> {
    return this.answers.get(task.id) ?? "";
  }
}

export class EchoAdapter implements AgentAdapter {
  async answer(task: Task): Promise<string> {
    return task.prompt;
  }
}
