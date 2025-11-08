// utils/sign.js
import crypto from "crypto";

export function signWebhook({ rawBody, timestamp, secret }) {
  const base = `${timestamp}.${rawBody}`;
  const mac = crypto.createHmac("sha256", secret).update(base).digest("hex");
  return `sha256=${mac}`;
}
