// // src/lib/api.js
// let accessToken = null;

// export function setAccessToken(t) { accessToken = t || null;console.log(accessToken); }
// export function clearAccessToken() { accessToken = null; }

// export async function api(url, options = {}) {
//   const doFetch = async () => fetch(url, {
//     ...options,
//     headers: {
//       ...(options.headers || {}),
//       ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
//     },
//     credentials: 'include', // send refresh cookie
//   });

//   let res = await doFetch();

//   // if access token expired, try refresh once
//   if (res.status === 401) {
//     const rr = await fetch('http://localhost:2000/auth/refresh', {
//       method: 'POST',
//       credentials: 'include',
//     });
//     if (rr.ok) {
//       const data = await rr.json();          // { accessToken }
//       setAccessToken(data.accessToken);
//       res = await doFetch();                  // retry original call
//     } else {
//       clearAccessToken();
//     }
//   }
//   return res;
// }


// src/lib/api.js
const BASE = import.meta.env.VITE_API_URL || 'http://localhost:2000'

let accessToken = null
let refreshPromise = null // prevent multiple simultaneous /auth/refresh calls

export function setAccessToken(t) { accessToken = t || null ;console.log(accessToken)}
export function clearAccessToken() { accessToken = null }

async function fetchJSON(pathOrUrl, opts = {}) {
  const url = pathOrUrl.startsWith('http') ? pathOrUrl : BASE + pathOrUrl
  const res = await fetch(url, {
    credentials: 'include', // sends refresh cookie
    ...opts,
    headers: {
      'Content-Type': 'application/json',
      ...(opts.headers || {}),
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
    },
    body: opts.body && typeof opts.body !== 'string'
      ? JSON.stringify(opts.body)
      : opts.body,
  })
// console.log(await res.json());
  // happy path
  if (res.ok) {
    // try json, fallback to empty object
    try { const data=await res.json();console.log(data); return data} catch { return {} }
  }

  // on 401, try one refresh (with a simple lock)
  if (res.status === 401) {
    if (!refreshPromise) {
      refreshPromise = fetch(BASE + '/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      }).then(async rr => {
        if (!rr.ok) throw new Error('refresh failed')
        const data = await rr.json()
        setAccessToken(data.accessToken)
      }).catch(err => {
        clearAccessToken()
        throw err
      }).finally(() => { refreshPromise = null })
    }

    try {
      await refreshPromise
      // retry original call once
      const retry = await fetchJSON(pathOrUrl, opts)
      return retry
    } catch (e) {
      // bubble original 401 error after failed refresh
      console.log(e);
      const msg = await safeErrorMessage(res)
      throw new Error(msg || 'Unauthorized')
    }
  }

  // other errors
  const msg = await safeErrorMessage(res)
  throw new Error(msg || `HTTP ${res.status}`)
}

async function safeErrorMessage(res) {
  try { const d = await res.json(); console.log(d,"\naccesstoken: ",accessToken);return d?.message } catch { }
}

// public requests (login/register) can just use fetchJSON too:
export const api = fetchJSON
export const request = fetchJSON
