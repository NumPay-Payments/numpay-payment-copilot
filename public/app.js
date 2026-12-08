const $ = (id) => document.getElementById(id);
const status = (text) => {
  $("status").textContent = text;
};
const result = (data) => {
  $("result").textContent = JSON.stringify(data, null, 2);
};
async function post(route, body) {
  const response = await fetch(route, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw Error(data.error);
  return data;
}
async function action(button, fn) {
  button.disabled = true;
  status("Working…");
  try {
    await fn();
  } catch (error) {
    status(error.message);
  } finally {
    button.disabled = false;
  }
}
let draft;
$("sample").onclick = () => {
  $("prompt").value = "Send 18.75 USDC to +12025550145 for coffee";
};
$("parse").onclick = () =>
  action($("parse"), async () => {
    const d = await post("/api/parse", { text: $("prompt").value });
    draft = d.payment;
    result(d);
    $("recipient").value = d.payment.recipient;
    $("amount").value = d.payment.amount;
    $("editor").hidden = false;
    status(
      d.engine === "configured-model"
        ? "Model output ready. Review every field."
        : "Local parser result. No model configured.",
    );
  });
$("confirm").onclick = () =>
  action($("confirm"), async () => {
    const d = await post("/api/review", {
      ...draft,
      recipient: $("recipient").value,
      amount: $("amount").value,
    });
    result({ ...d.payment, status: "sample-confirmed", sent: false });
    status("Sample confirmed. No wallet connected and no funds moved.");
  });
