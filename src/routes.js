import { createRouter, createWebHistory } from 'vue-router';
import TaskList from './components/TaskList.vue';
import TaskDetail from './components/TaskDetail.vue';
import Login from './components/Login.vue';
import AccessDenied from './components/AccessDenied.vue';
import { useAuthStore } from './store/authStore';

const routes = [
    {
        path: '/',
        name: 'TaskList',
        component: TaskList,
        meta: {
            requiresAuth:true
        }
    },
    {
        path: '/task/:id',
        name: 'TaskDetail',
        component: TaskDetail,
        meta: {
            requiresAuth:true
        }
    },
    {
        name: 'Login',
        path: '/login',
        component: Login,
        meta: {
            requiresAuth:false
        }
    },
    {
        name: 'Logout',
        path: '/logout',
        redirect: (to) => {
            const authStore = useAuthStore();
            authStore.logout();
            
            return to.query.returnTo || { name: 'Login' };
        }
    },
    {
        name: 'AccessDenied',
        path: '/access-denied',
        component: AccessDenied
    }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
});

router.beforeEach((to, from, next) => {
    const authStore = useAuthStore();
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth);

    if (requiresAuth) {
        if (authStore.isAuthenticated) {
            next();
        } else {
            next({ path: '/login', query: { redirect: to.fullPath } })
        }
    } else {
        next();
    }
});

export default router;