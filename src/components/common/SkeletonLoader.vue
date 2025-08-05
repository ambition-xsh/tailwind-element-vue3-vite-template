<template>
  <div class="skeleton-loader">
    <!-- 卡片骨架屏 -->
    <div v-if="type === 'card'" class="bg-card rounded-lg shadow-sm p-6 animate-pulse">
      <div class="flex items-center space-x-4 mb-4">
        <div class="w-12 h-12 bg-muted rounded-full"></div>
        <div class="flex-1">
          <div class="h-4 bg-muted rounded w-3/4 mb-2"></div>
          <div class="h-3 bg-muted rounded w-1/2"></div>
        </div>
      </div>
      <div class="space-y-3">
        <div class="h-4 bg-muted rounded"></div>
        <div class="h-4 bg-muted rounded w-5/6"></div>
        <div class="h-4 bg-muted rounded w-4/6"></div>
      </div>
    </div>

    <!-- 表格骨架屏 -->
    <div v-else-if="type === 'table'" class="bg-card rounded-lg shadow-sm p-6 animate-pulse">
      <div class="space-y-4">
        <div class="h-6 bg-muted rounded w-1/4 mb-6"></div>
        <div v-for="i in rows" :key="i" class="flex space-x-4">
          <div class="w-12 h-12 bg-muted rounded"></div>
          <div class="flex-1 space-y-2">
            <div class="h-4 bg-muted rounded w-3/4"></div>
            <div class="h-3 bg-muted rounded w-1/2"></div>
          </div>
          <div class="w-20 h-8 bg-muted rounded"></div>
        </div>
      </div>
    </div>

    <!-- 图表骨架屏 -->
    <div v-else-if="type === 'chart'" class="bg-card rounded-lg shadow-sm p-6 animate-pulse">
      <div class="h-6 bg-muted rounded w-1/3 mb-6"></div>
      <div class="h-64 bg-muted rounded"></div>
    </div>

    <!-- 列表骨架屏 -->
    <div v-else-if="type === 'list'" class="space-y-4">
      <div v-for="i in rows" :key="i" class="bg-card rounded-lg shadow-sm p-4 animate-pulse">
        <div class="flex items-center space-x-4">
          <div class="w-10 h-10 bg-muted rounded-full"></div>
          <div class="flex-1">
            <div class="h-4 bg-muted rounded w-3/4 mb-2"></div>
            <div class="h-3 bg-muted rounded w-1/2"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- 自定义骨架屏 -->
    <div v-else class="animate-pulse">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  type?: 'card' | 'table' | 'chart' | 'list' | 'custom'
  rows?: number
}

withDefaults(defineProps<Props>(), {
  type: 'card',
  rows: 5
})
</script>
