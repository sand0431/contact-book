import { createApp } from 'vue';
import App from './App.vue';
import { createRouter, createWebHistory } from 'vue-router';
import Home from './views/HomeView.vue';
import AddContact from './views/AddContactView.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/add', component: AddContact },
  { path: '/edit/:id', component: AddContact, props: true }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

createApp(App).use(router).mount('#app');

