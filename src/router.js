import { createRouter, createWebHistory } from 'vue-router'
import TagsPage from './views/tagsPage.vue'
import LoginPage from './views/LoginPage.vue'
import ItemTag from './views/ItemTag.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', component: TagsPage},
    {path: '/TagOptions', component: ItemTag},
    {path: '/login', component: LoginPage}

  ],
})

export default router