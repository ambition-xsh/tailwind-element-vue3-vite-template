import { defineStore } from "pinia"
import type { MenuItem } from "@/types"
import { useUserStore } from "@/stores/user" // Import the useUserStore

export const useMenuStore = defineStore("menu", {
  state: () => ({
    menuList: [] as MenuItem[],
    collapsed: false,
  }),

  getters: {
    filteredMenuList: (state) => {
      const userStore = useUserStore() // Declare the variable before using it
      return filterMenuByPermission(state.menuList, userStore.permissions)
    },
  },

  actions: {
    async getMenuList() {
      try {
        // 模拟菜单数据（实际项目中从API获取）
        const menuList: MenuItem[] = [
          {
            id: "dashboard",
            title: "仪表盘",
            path: "/dashboard",
            icon: "House",
            permission: "dashboard:view",
          },
          {
            id: "data-screen",
            title: "数据大屏",
            path: "/data-screen",
            icon: "Monitor",
            permission: "data-screen:view",
          },
          {
            id: "user-management",
            title: "用户管理",
            path: "/user-management",
            icon: "User",
            permission: "user:list",
          },
          {
            id: "role-management",
            title: "角色管理",
            path: "/role-management",
            icon: "UserFilled",
            permission: "role:list",
          },
          {
            id: "system-management",
            title: "系统管理",
            icon: "Setting",
            children: [
              {
                id: "system-settings",
                title: "系统设置",
                path: "/system-settings",
                permission: "system:setting",
              },
            ],
          },
          {
            id: "profile",
            title: "个人中心",
            path: "/profile",
            icon: "Avatar",
            permission: "profile:view",
          },
        ]

        this.menuList = menuList
      } catch (error) {
        console.error("获取菜单失败:", error)
      }
    },

    toggleCollapse() {
      this.collapsed = !this.collapsed
    },
  },
})

// 根据权限过滤菜单
function filterMenuByPermission(menuList: MenuItem[], permissions: string[]): MenuItem[] {
  return menuList.filter((menu) => {
    if (menu.permission && !permissions.includes(menu.permission) && !permissions.includes("*")) {
      return false
    }

    if (menu.children) {
      menu.children = filterMenuByPermission(menu.children, permissions)
    }

    return !menu.hidden
  })
}
