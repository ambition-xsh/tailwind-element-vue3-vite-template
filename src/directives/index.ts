import type { App } from "vue"
import { useUserStore } from "@/stores/user"

// 权限指令
const permission = {
  mounted(el: HTMLElement, binding: any) {
    const { value } = binding
    const userStore = useUserStore()

    if (value && !userStore.hasPermission(value)) {
      el.style.display = "none"
      // 或者直接移除元素
      // el.parentNode?.removeChild(el)
    }
  },

  updated(el: HTMLElement, binding: any) {
    const { value } = binding
    const userStore = useUserStore()

    if (value && !userStore.hasPermission(value)) {
      el.style.display = "none"
    } else {
      el.style.display = ""
    }
  },
}

export const setupDirectives = (app: App) => {
  app.directive("permission", permission)
}
