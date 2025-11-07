// // sender.js
// import fetch from "node-fetch";
// import { signWebhook } from "../../../utils/sign.js";
// import { v4 as uuid } from "uuid";
// import axios from "axios";

// const SECRET = process.env.WEBHOOK_SECRET;
// const KID = process.env.WEBHOOK_KID; // "key-2025-07"

// export async function sendUserCreated(eventPayload, retry = 0) {
//   const id = eventPayload.id || uuid();
//   const payload = { ...eventPayload, id };
//   const raw = JSON.stringify(payload);
//   const ts = Date.now().toString();
//   const sig = signWebhook({ rawBody: raw, timestamp: ts, secret: SECRET });

//   const res = await fetch(process.env.CHAT_WEBHOOK_URL, {
//     method: "POST",
//     headers: {
//       "Content-Type": "application/json",
//       "X-Webhook-Event": "user.created",
//       "X-Webhook-ID": id,
//       "X-Webhook-Timestamp": ts,
//       "X-Webhook-Signature": sig,
//       "X-Webhook-Key-Id": KID,
//       "X-Webhook-Retry": String(retry),
//     },
//     body: raw,
//   });
//   const res=await axios.post("",payload,{
//     headers:{
//          "Content-Type": "application/json",
//       "X-Webhook-Event": "user.created",
//       "X-Webhook-ID": id,
//       "X-Webhook-Timestamp": ts,
//       "X-Webhook-Signature": sig,
//       "X-Webhook-Key-Id": KID,
//       "X-Webhook-Retry": String(retry),
//     }
// })
//   return res.status; // Expect 2xx quickly
// }

// sender.js
import fetch from "node-fetch";
import { signWebhook } from "../../../utils/sign.js";
import { v4 as uuid } from "uuid";

const SECRET = process.env.WEBHOOK_SECRET;
const KID = process.env.WEBHOOK_KID;
const WEBHOOK_URL = process.env.CHAT_WEBHOOK_URL;

export async function sendUserCreated(eventPayload, retry = 0) {
  const id = eventPayload.id || uuid();
  const payload = { ...eventPayload, id };
  const raw = JSON.stringify(payload);
  const ts = Date.now().toString();
  const sig = signWebhook({ rawBody: raw, timestamp: ts, secret: SECRET });

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Webhook-Event": "user.created",
        "X-Webhook-ID": id,
        "X-Webhook-Timestamp": ts,
        "X-Webhook-Signature": sig,
        "X-Webhook-Key-Id": KID,
        "X-Webhook-Retry": String(retry),
      },
      body: raw,
    });

    const responseBody = await res.text(); // Can be JSON or plain text
    
    console.log(`✅ Webhook Success [${res.status}]: ${responseBody}`);

    if (!res.ok) {
      throw new Error(`Webhook failed with status ${res.status}`);
    }

    return { status: res.status, body: responseBody,res:res};
  } catch (err) {
    console.error(`❌ Webhook Error (retry=${retry}):`, err.message);
    console.log(err);
    if (retry < 3) {
      const delay = Math.pow(2, retry) * 1000; // exponential backoff: 1s, 2s, 4s
      console.warn(`⏳ Retrying in ${delay / 1000}s...`);

      await new Promise((res) => setTimeout(res, delay));
      return sendUserCreated(eventPayload, retry + 1);
    } else {
      console.error("🚫 Max retries reached. Webhook failed permanently.");
      return { status: 500, body: "Max retries reached" };
    }
  }
}
