import request from "@/utils/request"
import type { Permission, Role, UserPermissions } from "@/types/permission"

// 获取所有权限列表
export const getAllPermissions = (): Promise<Permission[]> => {
  return request.get("/permissions/all")
}

// 获取角色列表
export const getRoles = (): Promise<Role[]> => {
  return request.get("/roles")
}

// 获取用户权限
export const getUserPermissions = (userId: number): Promise<UserPermissions> => {
  return request.get(`/users/${userId}/permissions`)
}

// 更新角色权限
export const updateRolePermissions = (roleId: number, permissions: string[]) => {
  return request.put(`/roles/${roleId}/permissions`, { permissions })
}

// 分配用户角色
export const assignUserRoles = (userId: number, roleIds: number[]) => {
  return request.put(`/users/${userId}/roles`, { roleIds })
}
