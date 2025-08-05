export interface User {
  id: number
  username: string
  email: string
  avatar?: string
  roles: string[]
  permissions: string[]
}

export interface MenuItem {
  id: string
  title: string
  path?: string
  icon?: string
  children?: MenuItem[]
  permission?: string
  hidden?: boolean
}

export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

export interface LoginForm {
  username: string
  password: string
}

export interface ChartData {
  name: string
  value: number
}

export interface TableColumn {
  prop: string
  label: string
  width?: string | number
  formatter?: (row: any, column: any, cellValue: any) => string
}
