// import './assets/main.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import '@fortawesome/fontawesome-free/css/fontawesome.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css'; // for all icons
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import { createApp } from 'vue'
import App from './App.vue'
import { createPinia } from 'pinia';
import router from './routes';

const pinia = createPinia();
const app = createApp(App);
app.use(pinia)
app.use(router);
app.mount('#app')
