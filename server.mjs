import { start } from "./http.mjs";
import { parsePayment, validatePayment } from "./core.mjs";
import { modelJSON } from "./ai.mjs";
start({
  "POST /api/review": async (body) => ({
    payment: validatePayment(body),
    sent: false,
  }),
  "POST /api/parse": async (body) => {
    const text = body.text;
    if (typeof text !== "string" || text.length > 4000)
      throw Error("Invalid input");
    const ai = await modelJSON(
      "Extract one payment as {recipient,amount,currency,memo}. amount must be a decimal string. Only USDC or USD is supported.",
      text,
    );
    return {
      payment: ai ? validatePayment(ai) : parsePayment(text),
      engine: ai ? "configured-model" : "local-rule-parser",
      sent: false,
    };
  },
});
