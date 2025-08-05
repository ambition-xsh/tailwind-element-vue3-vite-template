import request from "@/utils/request"
import type { LoginForm, User } from "@/types"

export const login = (data: LoginForm): Promise<{ token: string }> => {
  // 模拟登录API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        token: "mock-jwt-token-" + Date.now(),
      })
    }, 1000)
  })
}

export const getUserInfo = (): Promise<User> => {
  // 模拟获取用户信息API
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 1,
        username: "admin",
        email: "admin@example.com",
        avatar: "/placeholder.svg?height=80&width=80",
        roles: ["admin"],
        permissions: ["*"], // 给予所有权限用于测试
      })
    }, 500)
  })
}

export const logout = () => {
  return request.post("/auth/logout")
}
