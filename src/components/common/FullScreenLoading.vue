<template>
  <teleport to="body">
    <transition name="loading-fade">
      <div
        v-if="visible"
        class="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      >
        <div class="flex flex-col items-center space-y-4">
          <!-- 加载动画 -->
          <div class="relative">
            <div class="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin border-t-blue-500"></div>
            <div class="absolute inset-0 w-16 h-16 border-4 border-transparent rounded-full animate-ping border-t-blue-300"></div>
          </div>
          
          <!-- 加载文字 -->
          <div class="text-white text-lg font-medium">
            {{ loadingText }}
          </div>
          
          <!-- 进度条 -->
          <div class="w-64 h-1 bg-gray-700 rounded-full overflow-hidden">
            <div 
              class="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 ease-out"
              :style="{ width: `${progress}%` }"
            ></div>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
interface Props {
  visible: boolean
  loadingText?: string
  progress?: number
}

withDefaults(defineProps<Props>(), {
  loadingText: '加载中...',
  progress: 0
})
</script>

<style scoped>
.loading-fade-enter-active,
.loading-fade-leave-active {
  transition: opacity 0.3s ease;
}

.loading-fade-enter-from,
.loading-fade-leave-to {
  opacity: 0;
}
</style>
