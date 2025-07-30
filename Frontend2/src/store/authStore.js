/* eslint-disable no-unused-vars */
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import axios from 'axios';
import Cookies from 'js-cookie';
import API from '../server.js';


const useAuthStore = create()(
  devtools(
    persist(
      (set, get) => ({
        // State
        user: null,
        isLoading: false,
        notifications: [],
        isAuthenticated: false,

        // Actions
        setLoading: (loading) => set({ isLoading: loading }),

        setUser: (user) => set({ 
          user, 
          isAuthenticated: !!user 
        }),

        addNotification: (message, type = 'success') => {
          const id = Date.now();
          const notification = { id, message, type };
          
          set((state) => ({
            notifications: [...state.notifications, notification]
          }));

          // Auto remove notification after 4 seconds
          setTimeout(() => {
            set((state) => ({
              notifications: state.notifications.filter(notif => notif.id !== id)
            }));
          }, 4000);
        },

        removeNotification: (id) => set((state) => ({
          notifications: state.notifications.filter(notif => notif.id !== id)
        })),

        login: async (credentials) => {
          set({ isLoading: true });
          try {
       
            const response = await API.post('/auth/login', credentials);
            const { token, user } = response.data;
            
            Cookies.set('authToken', token, { expires: 7 });
            set({ 
              user, 
              isAuthenticated: true,
              isLoading: false 
            });
            
            get().addNotification('Welcome back! 🚀', 'success');
            return { success: true };
          } catch (error) {
            const message = error.response?.data?.message || 'Login failed';
            get().addNotification(message, 'error');
            set({ isLoading: false });
            return { success: false, error: message };
          }
        },

        register: async (userData) => {
          set({ isLoading: true });
          try {
            const response = await API.post('/auth/signup', userData);
            get().addNotification('Verification email sent! Check your inbox 📧', 'success');
            set({ isLoading: false });
            return { success: true };
          } catch (error) {
            const message = error.response?.data?.message || 'Registration failed';
            get().addNotification(message, 'error');
            set({ isLoading: false });
            return { success: false, error: message };
          }
        },

        forgotPassword: async (email) => {
          set({ isLoading: true });
          try {
            await API.post('/auth/forgot-password', { email });
            get().addNotification('Reset link sent to your email! 📧', 'success');
            set({ isLoading: false });
            return { success: true };
          } catch (error) {
            const message = error.response?.data?.message || 'Failed to send reset email';
            get().addNotification(message, 'error');
            set({ isLoading: false });
            return { success: false, error: message };
          }
        },

        resetPassword: async (token, password) => {
          set({ isLoading: true });
          try {
            await API.post('/auth/reset-password', { token, password });
            get().addNotification('Password reset successfully! 🎉', 'success');
            set({ isLoading: false });
            return { success: true };
          } catch (error) {
            const message = error.response?.data?.message || 'Failed to reset password';
            get().addNotification(message, 'error');
            set({ isLoading: false });
            return { success: false, error: message };
          }
        },

        updateProfile: async (profileData) => {
          set({ isLoading: true });
          try {
            const response = await API.put('/user/profile', profileData, {
              headers: { Authorization: `Bearer ${Cookies.get('authToken')}` }
            });
            set({ 
              user: response.data.user,
              isLoading: false 
            });
            get().addNotification('Profile updated successfully! 🚀', 'success');
            return { success: true };
          } catch (error) {
            const message = error.response?.data?.message || 'Failed to update profile';
            get().addNotification(message, 'error');
            set({ isLoading: false });
            return { success: false, error: message };
          }
        },

        socialLogin: (provider) => {
          get().addNotification(`Redirecting to ${provider}...`, 'info');
          window.location.href = `/api/auth/${provider.toLowerCase()}`;
        },

        fetchUser: async () => {
          const token = Cookies.get('authToken');
          if (!token) {
            set({ isLoading: false });
            return;
          }

          try {
            const response = await axios.get('/api/user', {
              headers: { Authorization: `Bearer ${token}` }
            });
            set({ 
              user: response.data,
              isAuthenticated: true,
              isLoading: false 
            });
          } catch (error) {
            Cookies.remove('authToken');
            set({ 
              user: null,
              isAuthenticated: false,
              isLoading: false 
            });
          }
        },

        logout: () => {
          Cookies.remove('authToken');
          set({ 
            user: null, 
            isAuthenticated: false,
            isLoading: false 
          });
          get().addNotification('See you later! 👋', 'success');
        },

        // Initialize auth state
        initialize: () => {
          set({ isLoading: true });
          get().fetchUser();
        }
      }),
      {
        name: 'auth-storage',
        partialize: (state) => ({ 
          user: state.user,
          isAuthenticated: state.isAuthenticated 
        })
      }
    ),
    { name: 'auth-store' }
  )
);

export default useAuthStore;
