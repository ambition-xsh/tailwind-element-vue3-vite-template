import axios, { type AxiosInstance, type AxiosResponse } from "axios"
import { ElMessage } from "element-plus"
import { useUserStore } from "@/stores/user"
import { useAppStore } from "@/stores/app"
import router from "@/router"
import NProgress from "nprogress"

// 请求计数器
let requestCount = 0

// 创建多个axios实例
const createAxiosInstance = (baseURL: string): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
    },
  })

  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      requestCount++

      // 显示进度条
      NProgress.start()

      const userStore = useUserStore()
      const token = userStore.token

      const appStore = useAppStore()

      // 显示全屏加载（可选，根据请求配置决定）
      if (config.headers?.["show-loading"]) {
        appStore.showLoading("请求处理中...")
      }

      if (token) {
        config.headers.Authorization = `Bearer ${token}`
      }

      return config
    },
    (error) => {
      requestCount--
      NProgress.done()
      return Promise.reject(error)
    },
  )

  // 响应拦截器
  instance.interceptors.response.use(
    (response: AxiosResponse) => {
      requestCount--

      // 隐藏进度条
      if (requestCount <= 0) {
        NProgress.done()
        requestCount = 0

        // 隐藏全屏加载
        const appStore = useAppStore()
        appStore.hideLoading()
      }

      const { code, message, data } = response.data
      const userStore = useUserStore()

      if (code === 200) {
        return data
      } else if (code === 401) {
        ElMessage.error("登录已过期，请重新登录")
        userStore.logout()
        router.push("/login")
        return Promise.reject(new Error(message))
      } else {
        ElMessage.error(message || "请求失败")
        return Promise.reject(new Error(message))
      }
    },
    (error) => {
      requestCount--

      if (requestCount <= 0) {
        NProgress.done()
        requestCount = 0

        // 隐藏全屏加载
        const appStore = useAppStore()
        appStore.hideLoading()
      }

      ElMessage.error(error.message || "网络错误")
      return Promise.reject(error)
    },
  )

  return instance
}

// 创建不同的API实例
export const api1 = createAxiosInstance("/api")
export const api2 = createAxiosInstance("/api2")

// 默认导出主API
export default api1
