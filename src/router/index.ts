import { createRouter, createWebHistory } from "vue-router"
import type { RouteRecordRaw } from "vue-router"
import { useUserStore } from "@/stores/user"
import { useMenuStore } from "@/stores/menu"
import NProgress from "nprogress"
import { ElMessage } from "element-plus"

const routes: RouteRecordRaw[] = [
  {
    path: "/login",
    name: "Login",
    component: () => import("@/views/Login.vue"),
    meta: { title: "登录", requiresAuth: false },
  },
  {
    path: "/",
    name: "Layout",
    component: () => import("@/layout/index.vue"),
    redirect: "/dashboard",
    children: [
      {
        path: "dashboard",
        name: "Dashboard",
        component: () => import("@/views/Dashboard.vue"),
        meta: { title: "仪表盘", icon: "dashboard" },
      },
      {
        path: "data-screen",
        name: "DataScreen",
        component: () => import("@/views/DataScreen.vue"),
        meta: { title: "数据大屏", icon: "monitor" },
      },
      {
        path: "user-management",
        name: "UserManagement",
        component: () => import("@/views/UserManagement.vue"),
        meta: { title: "用户管理", icon: "user", permission: "user:list" },
      },
      {
        path: "role-management",
        name: "RoleManagement",
        component: () => import("@/views/RoleManagement.vue"),
        meta: { title: "角色管理", icon: "role", permission: "role:list" },
      },
      {
        path: "system-settings",
        name: "SystemSettings",
        component: () => import("@/views/SystemSettings.vue"),
        meta: { title: "系统设置", icon: "setting", permission: "system:setting" },
      },
      {
        path: "profile",
        name: "Profile",
        component: () => import("@/views/Profile.vue"),
        meta: { title: "个人中心", icon: "user" },
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: () => import("@/views/404.vue"),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 白名单
const whiteList = ["/login", "/404"]

// 路由守卫
router.beforeEach(async (to, from, next) => {
  NProgress.start()

  const userStore = useUserStore()
  const menuStore = useMenuStore()

  // 设置页面标题
  document.title = to.meta?.title ? `${to.meta.title} - Vue Admin` : "Vue Admin"

  if (userStore.isLoggedIn) {
    if (to.path === "/login") {
      next({ path: "/" })
    } else {
      // 检查是否有用户信息
      if (!userStore.userInfo) {
        try {
          await userStore.getUserInfo()
          await menuStore.getMenuList()
          next()
        } catch (error) {
          console.error("获取用户信息失败:", error)
          userStore.logout()
          next("/login")
        }
      } else {
        // 检查权限
        if (to.meta?.permission && !userStore.hasPermission(to.meta.permission as string)) {
          ElMessage.error("没有访问权限")
          next(from.path || "/")
        } else {
          next()
        }
      }
    }
  } else {
    if (whiteList.includes(to.path)) {
      next()
    } else {
      next("/login")
    }
  }
})

router.afterEach(() => {
  NProgress.done()
})

export default router
