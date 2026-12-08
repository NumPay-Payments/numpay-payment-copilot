import test from "node:test";
import assert from "node:assert/strict";
import { parsePayment, validatePayment } from "../core.mjs";
test("parses an email payment with exact decimals", () =>
  assert.deepEqual(
    parsePayment("Send $25.50 USDC to alex@example.com for lunch"),
    {
      recipient: "alex@example.com",
      amount: "25.50",
      currency: "USDC",
      memo: "lunch",
      status: "needs-human-review",
      network: "Base",
      mode: "sample",
    },
  ));
test("parses international phones without interpreting phone digits as money", () =>
  assert.equal(
    parsePayment("Send 18.75 USDC to +12025550145").amount,
    "18.75",
  ));
test("requires one amount and one recipient", () => {
  for (const text of [
    "Send to alex@example.com",
    "Send 20 or 30 to alex@example.com",
    "Send 20 to alex@example.com and sam@example.com",
    "Send €20 to alex@example.com",
    "Send -20 to alex@example.com",
  ])
    assert.throws(() => parsePayment(text));
});
test("rejects invalid model output and overprecision", () => {
  assert.throws(() => validatePayment({ recipient: "bad", amount: "20" }));
  assert.throws(() =>
    validatePayment({ recipient: "alex@example.com", amount: "0.0000001" }),
  );
});
