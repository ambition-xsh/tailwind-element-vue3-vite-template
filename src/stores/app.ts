import { defineStore } from "pinia"

export const useAppStore = defineStore("app", {
  state: () => ({
    // 加载状态
    loading: false,
    loadingText: "加载中...",
    loadingProgress: 0,

    // 主题模式
    isDark: localStorage.getItem("theme") === "dark" || false,

    // 语言设置
    locale: localStorage.getItem("locale") || "zh-CN",

    // 全屏状态
    isFullscreen: false,
  }),

  actions: {
    // 显示全屏加载
    showLoading(text = "加载中...", progress = 0) {
      this.loading = true
      this.loadingText = text
      this.loadingProgress = progress
    },

    // 隐藏全屏加载
    hideLoading() {
      this.loading = false
      this.loadingProgress = 0
    },

    // 更新加载进度
    updateLoadingProgress(progress: number, text?: string) {
      this.loadingProgress = progress
      if (text) {
        this.loadingText = text
      }
    },

    // 切换主题
    toggleTheme() {
      this.isDark = !this.isDark
      localStorage.setItem("theme", this.isDark ? "dark" : "light")
      this.applyTheme()
    },

    // 应用主题
    applyTheme() {
      if (this.isDark) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    },

    // 设置语言
    setLocale(locale: string) {
      this.locale = locale
      localStorage.setItem("locale", locale)
    },

    // 切换全屏
    toggleFullscreen() {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen()
        this.isFullscreen = true
      } else {
        document.exitFullscreen()
        this.isFullscreen = false
      }
    },

    // 初始化应用设置
    initApp() {
      this.applyTheme()

      // 监听全屏状态变化
      document.addEventListener("fullscreenchange", () => {
        this.isFullscreen = !!document.fullscreenElement
      })
    },
  },
})
