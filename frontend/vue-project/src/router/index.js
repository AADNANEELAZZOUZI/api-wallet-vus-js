import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/login",
    component: () => import("../views/Login.vue")
  },
  {
    path: "/register",
    component: () => import("../views/Register.vue")
  },
  {
    path: "/",
    component: () => import("../views/Dashboard.vue"),
    meta: { auth: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");
  if(to.meta.auth && !token) next("/login");
  else next();
});

export default router;