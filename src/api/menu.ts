import request from "@/utils/request"
import type { MenuItem } from "@/types"

export const getMenuList = (): Promise<MenuItem[]> => {
  return request.get("/menu/list")
}
