import { createMemoryHistory, createRouter } from "vue-router";

import Hero from '../components/sections/Hero.vue';
import Projects from '../components/sections/Projects.vue';
import Contact from '../components/sections/Contact.vue';

const routes = [
    {path: '/about', component: Hero},
    {path: '/projects', component: Projects},
    {path: '/contact', component: Contact}
];

const router = createRouter({
    history: createMemoryHistory(),
    routes,       
});

export default router;