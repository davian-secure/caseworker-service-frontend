<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-6 col-lg-4">
        <div class="card shadow">
          <div class="card-body p-4">
            <h2 class="card-title text-center mb-4">Login</h2>
            
            <form @submit.prevent="handleLogin">
              <!-- Error Alert -->
              <div v-if="error" class="alert alert-danger alert-dismissible fade show" role="alert">
                {{ error }}
                <button type="button" class="btn-close" @click="error = ''" aria-label="Close"></button>
              </div>

              <!-- Username Input -->
              <div class="mb-3">
                <label for="username" class="form-label">Username</label>
                <input
                  v-model="username"
                  type="text"
                  class="form-control"
                  id="username"
                  placeholder="Enter your username"
                  required
                >
              </div>

              <!-- Password Input -->
              <div class="mb-4">
                <label for="password" class="form-label">Password</label>
                <input
                  v-model="password"
                  type="password"
                  class="form-control"
                  id="password"
                  placeholder="Enter your password"
                  required
                >
              </div>

              <!-- Submit Button -->
              <button type="submit" class="btn btn-primary w-100 mb-3">
                <span v-if="loading" class="spinner-border spinner-border-sm me-2" role="status"></span>
                {{ loading ? 'Logging in...' : 'Login' }}
              </button>

              <!-- Optional: Forgot Password Link -->
              <div class="text-center">
                <a href="#" class="text-decoration-none">Forgot password?</a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '@/store/authStore';
import { useRoute } from 'vue-router';

const username = ref('');
const password = ref('');
const authStore = useAuthStore();
const route = useRoute();
const error = ref('')
const loading = ref(false);


const handleLogin = async () => {
    authStore.login(
        { 
            username: username.value, 
            password: password.value 
        }
    ).then((response) => {
        window.location.href = route.query.redirect || '/';
    })
    .catch((response) => {
        error.value = response?.response?.data?.data?.error || 'Login failed'
    });
};
</script>