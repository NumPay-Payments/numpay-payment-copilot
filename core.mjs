export function validatePayment(value) {
  const recipient = String(value.recipient || "").trim(),
    amount = String(value.amount ?? "");
  if (
    !/^(?:[^\s@]+@[^\s@]+\.[^\s@]+|\+[1-9]\d{7,14}|0x[0-9a-fA-F]{40})$/.test(
      recipient,
    )
  )
    throw Error(
      "Enter one valid email, international phone number or wallet address.",
    );
  if (!/^\d{1,9}(?:\.\d{1,6})?$/.test(amount) || Number(amount) <= 0)
    throw Error("Enter a positive amount with at most six decimals.");
  if (value.currency && value.currency !== "USDC" && value.currency !== "USD")
    throw Error("This demo only prepares USDC payments.");
  return {
    recipient,
    amount,
    currency: "USDC",
    memo: String(value.memo || "").slice(0, 160),
    status: "needs-human-review",
    network: "Base",
    mode: "sample",
  };
}
export function parsePayment(text) {
  if (typeof text !== "string" || text.length > 4000)
    throw Error("Enter a short payment instruction.");
  const contacts =
    text.match(
      /0x[0-9a-fA-F]{40}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|\+[1-9]\d{7,14}/g,
    ) || [];
  if (contacts.length !== 1) throw Error("Include exactly one recipient.");
  const rest = text.replace(contacts[0], ""),
    amounts = [
      ...rest.matchAll(
        /(?:\$\s*|\b)(\d+(?:\.\d+)?)\s*(?:USDC|USD|dollars)?\b/gi,
      ),
    ];
  if (/(?:^|[\s(])-\s*\$?\d/.test(rest))
    throw Error("Amount must be positive.");
  if (amounts.length !== 1) throw Error("Include exactly one payment amount.");
  if (/\b(?:EUR|GBP|BTC|ETH)\b|[€£]/i.test(rest))
    throw Error("Use USDC; currency conversion is not implemented.");
  return validatePayment({
    recipient: contacts[0],
    amount: amounts[0][1],
    memo: text.match(/\bfor\s+(.+)$/i)?.[1] || "",
  });
}
