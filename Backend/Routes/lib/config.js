export const PENDING = new Map(); // state -> { client_id, redirect_uri, code_challenge, ... }
export const CODES = new Map(); // code  -> { client_id, redirect_uri, code_challenge, sub, exp }
export const CLIENTS = {
    "chat-ui": { redirect_uris: ["http://localhost:5173/callback"] }
};
