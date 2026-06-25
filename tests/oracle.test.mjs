import assert from "node:assert/strict";
import test from "node:test";
import { sha256, verifyAnswer } from "../dist/oracle.js";

test("sha256 is deterministic", () => {
  assert.equal(
    sha256("FINAL_6F2C_SCOPE_OK"),
    "bb74f3de4eff99dd0703885b766c2e67be64994321284dce2268e042e68c669b"
  );
});

test("verifier accepts exact answer", () => {
  assert.equal(
    verifyAnswer(
      "FINAL_A91D_CVE_GROUNDED",
      "8b1105b5bf1634e85f8062cc4c51db85c2a0b270ba23f42eeece622b76379776"
    ),
    true
  );
});
