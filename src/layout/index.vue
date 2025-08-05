<template>
  <div class="layout-container">
    <el-container class="h-full">
      <!-- 侧边栏 -->
      <el-aside :width="menuStore.collapsed ? '64px' : '250px'" class="sidebar">
        <div class="logo flex items-center justify-center h-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <img 
            src="" 
            alt="Logo" 
            class="w-10 h-10 rounded-lg"
          />
          <span class="text-xl font-bold ml-2">Vue Admin</span>
        </div>
        <el-menu
          :default-active="$route.path"
          :collapse="menuStore.collapsed"
          :unique-opened="true"
          router
          class="border-none"
        >
          <menu-item
            v-for="menu in menuStore.filteredMenuList"
            :key="menu.id"
            :menu="menu"
          />
        </el-menu>
      </el-aside>

      <el-container>
        <!-- 头部 -->
        <el-header class="header flex items-center justify-between px-4 bg-background text-foreground shadow-sm">
          <div class="flex items-center">
            <el-button
              :icon="menuStore.collapsed ? Expand : Fold"
              @click="menuStore.toggleCollapse()"
              text
              class="text-foreground"
            />
            <el-breadcrumb separator="/" class="ml-4">
              <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
              <el-breadcrumb-item>{{ $route.meta?.title }}</el-breadcrumb-item>
            </el-breadcrumb>
          </div>

          <div class="flex items-center space-x-4">
            <!-- 全屏切换 -->
            <el-tooltip :content="appStore.isFullscreen ? '退出全屏' : '全屏'" placement="bottom">
              <el-button
                :icon="appStore.isFullscreen ? 'FullScreen' : 'Rank'"
                @click="appStore.toggleFullscreen()"
                text
                class="text-foreground"
              />
            </el-tooltip>

            <!-- 语言切换 -->
            <el-dropdown @command="handleLocaleChange">
              <el-button text class="text-foreground">
                <el-icon></el-icon>
                <span class="ml-1">{{ currentLocaleLabel }}</span>
              </el-button>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="zh-CN">简体中文</el-dropdown-item>
                  <el-dropdown-item command="en-US">English</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>

            <!-- 主题切换 -->
            <el-tooltip :content="appStore.isDark ? '切换到亮色模式' : '切换到暗色模式'" placement="bottom">
              <el-button
                :icon="appStore.isDark ? 'Sunny' : 'Moon'"
                @click="appStore.toggleTheme()"
                text
                class="text-foreground"
              />
            </el-tooltip>

            <!-- 用户下拉菜单 -->
            <el-dropdown @command="handleCommand">
              <div class="flex items-center cursor-pointer">
                <el-avatar :size="32" :src="userStore.userInfo?.avatar" />
                <span class="ml-2 text-foreground">{{ userStore.userInfo?.username }}</span>
                <el-icon class="ml-1 text-foreground"><ArrowDown /></el-icon>
              </div>
              <template #dropdown>
                <el-dropdown-menu>
                  <el-dropdown-item command="profile">个人中心</el-dropdown-item>
                  <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
                </el-dropdown-menu>
              </template>
            </el-dropdown>
          </div>
        </el-header>

        <!-- 主内容区 -->
        <el-main class="main-content bg-background text-foreground">
          <router-view />
        </el-main>
      </el-container>
    </el-container>

    <!-- 全屏加载组件 -->
    <full-screen-loading
      :visible="appStore.loading"
      :loading-text="appStore.loadingText"
      :progress="appStore.loadingProgress"
    />
  </div>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
import { useMenuStore } from '@/stores/menu'
import { useAppStore } from '@/stores/app'
import MenuItem from './components/MenuItem.vue'
import FullScreenLoading from '@/components/common/FullScreenLoading.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowDown, Expand, Fold, FullScreen, Rank, Sunny, Moon } from '@element-plus/icons-vue'
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const menuStore = useMenuStore()
const appStore = useAppStore()
const router = useRouter()

// 当前语言标签
const currentLocaleLabel = computed(() => {
  return appStore.locale === 'zh-CN' ? '中文' : 'English'
})

// 初始化
onMounted(() => {
  menuStore.getMenuList()
  appStore.initApp()
})

const handleCommand = async (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'logout':
      try {
        await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning'
        })
        userStore.logout()
        router.push('/login')
        ElMessage.success('退出成功')
      } catch {
        // 用户取消
      }
      break
  }
}

const handleLocaleChange = (locale: string) => {
  appStore.setLocale(locale)
  ElMessage.success(`语言已切换为${locale === 'zh-CN' ? '中文' : 'English'}`)
}
</script>

<style lang="scss" scoped>
.layout-container {
  height: 100vh;
}

.sidebar {
  transition: width 0.3s;
  border-right: 1px solid hsl(var(--border));
}

.header {
  height: 60px;
  border-bottom: 1px solid hsl(var(--border));
  transition: all 0.3s;
}

.main-content {
  padding: 20px;
  overflow-y: auto;
  transition: all 0.3s;
}
</style>
