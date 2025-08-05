import { defineStore } from "pinia";
import type { User, LoginForm } from "@/types";
import { login, getUserInfo } from "@/api/user";

export const useUserStore = defineStore("user", {
  state: () => ({
    token: localStorage.getItem("token") || "",
    userInfo: null as User | null,
    permissions: [] as string[],
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    hasPermission: (state) => (permission: string) => {
      return (
        state.permissions.includes(permission) ||
        state.permissions.includes("*")
      );
    },
  },

  actions: {
    async login(loginForm: LoginForm) {
      try {
        const { token } = await login(loginForm);
        this.token = token;
        localStorage.setItem("token", token);
        await this.getUserInfo();
        return Promise.resolve();
      } catch (error) {
        return Promise.reject(error);
      }
    },

    async getUserInfo() {
      try {
        const userInfo = await getUserInfo();
        this.userInfo = userInfo;
        this.permissions = userInfo.permissions;
        return userInfo;
      } catch (error) {
        this.logout();
        return Promise.reject(error);
      }
    },

    logout() {
      this.token = "";
      this.userInfo = null;
      this.permissions = [];
      localStorage.removeItem("token");
    },
  },
});
