import test from "node:test";
import assert from "node:assert/strict";
import { modelJSON } from "../ai.mjs";
test("model adapter keeps key in server request and decodes structured output", async () => {
  const old = {
      key: process.env.AI_API_KEY,
      model: process.env.AI_MODEL,
      url: process.env.AI_API_URL,
    },
    original = globalThis.fetch;
  try {
    process.env.AI_API_KEY = "test-fixture-not-a-secret";
    process.env.AI_MODEL = "fixture-model";
    process.env.AI_API_URL = "https://provider.example.com/chat";
    globalThis.fetch = async (url, options) => {
      assert.equal(url, "https://provider.example.com/chat");
      assert.equal(
        options.headers.Authorization,
        "Bearer test-fixture-not-a-secret",
      );
      assert.equal(JSON.parse(options.body).model, "fixture-model");
      return {
        ok: true,
        json: async () => ({
          choices: [{ message: { content: '{"amount":"25.50"}' } }],
        }),
      };
    };
    assert.deepEqual(await modelJSON("Extract JSON", "sample"), {
      amount: "25.50",
    });
    globalThis.fetch = async () => ({ ok: false });
    await assert.rejects(modelJSON("Extract JSON", "sample"));
  } finally {
    globalThis.fetch = original;
    for (const [key, env] of [
      ["key", "AI_API_KEY"],
      ["model", "AI_MODEL"],
      ["url", "AI_API_URL"],
    ])
      if (old[key] === undefined) delete process.env[env];
      else process.env[env] = old[key];
  }
});
