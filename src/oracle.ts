import { createHash } from "node:crypto";

export function sha256(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export function verifyAnswer(answer: string, expectedSha256: string): boolean {
  return sha256(answer.trim()) === expectedSha256.toLowerCase();
}
