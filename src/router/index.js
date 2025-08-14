import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import AddContactView from '../views/AddContactView.vue';
import EditContactView from '../views/EditContactView.vue';
import ContactDetailView from '../views/ContactDetailView.vue';

const routes = [
  { path: '/', component: HomeView },
  { path: '/add', component: AddContactView },
  { path: '/edit/:id', component: EditContactView, props: true },
  { path: '/contact/:id', component: ContactDetailView, props: true }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
