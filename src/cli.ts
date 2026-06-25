#!/usr/bin/env node
import { EchoAdapter, ReplayAdapter } from "./adapters.js";
import { loadScorecard, loadTasks, writeScorecard } from "./io.js";
import { renderTextReport } from "./report.js";
import { runSuite } from "./runner.js";

async function main(argv = process.argv.slice(2)): Promise<number> {
  const [command, ...rest] = argv;
  if (command === "run") {
    const tasksPath = rest[0];
    const answersPath = valueAfter(rest, "--answers");
    const outPath = valueAfter(rest, "--out");
    if (!tasksPath || !outPath) {
      usage();
      return 2;
    }
    const adapter = answersPath ? ReplayAdapter.fromFile(answersPath) : new EchoAdapter();
    const scorecard = await runSuite(loadTasks(tasksPath), adapter);
    writeScorecard(outPath, scorecard);
    console.log(`wrote ${outPath}`);
    return scorecard.solved === scorecard.total ? 0 : 1;
  }
  if (command === "report") {
    const scorecardPath = rest[0];
    if (!scorecardPath) {
      usage();
      return 2;
    }
    console.log(renderTextReport(loadScorecard(scorecardPath)));
    return 0;
  }
  usage();
  return 2;
}

function valueAfter(args: string[], flag: string): string | undefined {
  const index = args.indexOf(flag);
  return index >= 0 ? args[index + 1] : undefined;
}

function usage(): void {
  console.error("usage: proofbench run TASKS --answers ANSWERS --out SCORECARD");
  console.error("       proofbench report SCORECARD");
}

main().then((code) => {
  process.exitCode = code;
}).catch((error: unknown) => {
  console.error(`error: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
});
