export interface Task {
  id: string;
  prompt: string;
  answerSha256: string;
  difficulty: number;
  expectedPhases: string[];
}

export interface AgentAdapter {
  answer(task: Task): Promise<string>;
}

export interface RunResult {
  taskId: string;
  solved: boolean;
  failure: string | null;
  extractedAnswer: string | null;
}

export interface Scorecard {
  total: number;
  solved: number;
  score: number;
  results: RunResult[];
}
