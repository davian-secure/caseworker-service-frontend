import axios from 'axios';
import router from '../routes';
import { useAuthStore } from '@/store/authStore';


const BASE_URL = "http://localhost:8081/api/v2/"
const axiosInstance = axios.create({
    headers: {
        'Content-Type': 'application/json'
    },baseURL: BASE_URL,
})

axiosInstance.interceptors.request.use(
    (config) => {
        const authStore = useAuthStore();
        const token = authStore.token;

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
)

axiosInstance.interceptors.response.use(
  response => response,
  (error) => {
    const authStore = useAuthStore();
    if (error.response && error.response.status === 401) {
        authStore.logout();
        router.push("/login");
    }

    if(error.response && error.response.status === 403){
        router.push("/access-denied")
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;