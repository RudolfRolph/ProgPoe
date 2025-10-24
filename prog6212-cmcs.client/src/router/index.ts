import { createRouter, createWebHistory } from "vue-router";
import RouterGuard from "@/middleware/RouterGuard.global";




const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "app",
      component: () => import("@/views/index.vue"),
      meta: { private: true },
    },
    {
      path: "/login",
      name: "auth:login",
      component: () => import("@/views/login.vue"),
      meta: { private: false },
    },
  ],
});

router.beforeResolve((to, from, next) => RouterGuard(to, from, next));
export default router;
