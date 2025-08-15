// src/lib/api.js
let accessToken = null;

export function setAccessToken(t) { accessToken = t || null;console.log(accessToken); }
export function clearAccessToken() { accessToken = null; }

export async function api(url, options = {}) {
  const doFetch = async () => fetch(url, {
    ...options,
    headers: {
      ...(options.headers || {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    credentials: 'include', // send refresh cookie
  });

  let res = await doFetch();

  // if access token expired, try refresh once
  if (res.status === 401) {
    const rr = await fetch('http://localhost:2000/auth/refresh', {
      method: 'POST',
      credentials: 'include',
    });
    if (rr.ok) {
      const data = await rr.json();          // { accessToken }
      setAccessToken(data.accessToken);
      res = await doFetch();                  // retry original call
    } else {
      clearAccessToken();
    }
  }
  return res;
}
