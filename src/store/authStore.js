// stores/auth.js
import { defineStore } from 'pinia';
import { jwtDecode } from 'jwt-decode';
import { computed, ref } from 'vue';
import router from '@/routes';
import auth from '../server/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(JSON.parse(localStorage.getItem('token')) || null);

  const decoded = ref(null);

  if (token.value) {
    try {
      decoded.value = jwtDecode(token.value);
    } catch (error) {
      console.error('Invalid token:', error);
      decoded.value = null;
    }
  }

  const isAuthenticated = computed(() => !!token.value && !isTokenExpired());

  const id = computed(() => decoded.value?.sub || null);

  function setToken(data) {
    token.value = data;
    localStorage.setItem('token', JSON.stringify(data));
  }

  function removeUser() {
    token.value = null;
    localStorage.removeItem('token');
  }

  function isTokenExpired() {
    if (!token) return true;
    
    try {
      return Date.now() >= decoded.value?.exp * 1000;
    } catch (error) {
      return true;
    }
  }

  async function login(data) {
      const response = await (auth).login(data)

      if(response.status == 200){
          setToken(response.data.data.accessToken);
      }

      return response;

  }

  function logout() {
    removeUser();
    router.push({ name: 'Login' });
  }

  return {
    id: id,
    token: token,
    isAuthenticated,
    login,
    logout,
    isTokenExpired
  };
});