import { create } from 'zustand'
import { clearAccessToken, request, setAccessToken } from '../libs/api'


// async function request(path, { method='GET', body, token } = {}) {
//   const res = await fetch((import.meta.env.VITE_API_URL || 'http://localhost:2000') + path, {
//     method,
//     headers: {
//       'Content-Type': 'application/json',
//       ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     },
//     credentials: 'include',
//     body: body ? JSON.stringify(body) : undefined,
//   })
//   const data = await res.json().catch(()=> ({}))
//   if (!res.ok) {
//     throw new Error(data?.message || `HTTP ${res.status}`)
//   }
//   return data
// }

const useAuth = create((set, get) => ({
  isAuthed: false,
  user: null,
  token: null,
  loading: false,
  error: null,

  async login({ email, password }) {
    set({ loading: true, error: null })
    try {
      const data = await request('/auth/login', { method:'POST', body:{ email, password } })
      set({ isAuthed: true, user: data.user, token: data.accessToken, loading: false })
      console.log(data.accessToken);
      setAccessToken(data.accessToken);
      // console.log(data.accessToken);
    } catch (e) {
      set({ error: e.message, loading: false })
      throw e
    }

  },

  async register(payload) {
    set({ loading: true, error: null })
    try {
      await request('/auth/signup', { method:'POST', body: payload })
      set({ loading: false })
      // user proceeds to /verify screen
    } catch (e) {
      set({ error: e.message, loading: false })
      throw e
    }
  },

  async forgotPassword(email) {
    set({ loading: true, error: null })
    try {
      await request('/auth/forgot-password', { method:'POST', body:{ email } })
      set({ loading: false })
    } catch (e) {
      set({ error: e.message, loading: false })
      throw e
    }
  },

  async resetPassword({ token, password }) {
    set({ loading: true, error: null })
    try {
      await request('/auth/reset-password', { method:'POST', body:{ token, password } })
      set({ loading:false })
    } catch (e) {
      set({ error: e.message, loading:false })
      throw e
    }
  },

  socialLogin(provider) {
    // redirects to your backend OAuth initiator
    window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:2000'}/auth/${provider}`
  },

  // called after OAuth redirect with ?token=... (and maybe user json)
  completeSocialLogin(token, user) {
    set({ isAuthed: true, user, token })
  },

  async checkSession() {
    set({ loading:true, error:null })
    try {
      const data = await request('/auth/me', { token: get().token })
      set({ isAuthed: true, user: data.user, token: data.token ?? get().token, loading:false })
    } catch {
      set({ loading:false })
    }
  },

  async logout() {
    try { await request('/auth/logout', { method:'POST', token:get().token }) } catch {
             set({ isAuthed: false, user: null, token: null });
             clearAccessToken();
             
    }
   
  },
}))

export default useAuth;
