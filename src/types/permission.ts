// 权限相关类型定义
export interface Permission {
  id: string
  name: string
  code: string
  type: "menu" | "button"
  path?: string
  icon?: string
  sort: number
  children?: Permission[]
}

export interface Role {
  id: number
  name: string
  code: string
  description: string
  permissions: string[]
}

export interface UserPermissions {
  userId: number
  username: string
  roles: Role[]
  permissions: string[]
  menuPermissions: Permission[]
}
