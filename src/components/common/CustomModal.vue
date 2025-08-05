<template>
  <teleport to="body">
    <transition name="modal-backdrop">
      <div
        v-if="modelValue"
        class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/50 backdrop-blur-sm"
        @click="handleBackdropClick"
      >
        <transition name="modal-content">
          <div
            v-if="modelValue"
            :class="[
              'relative bg-card text-card-foreground rounded-xl shadow-2xl transform transition-all duration-300',
              'max-h-[90vh] overflow-hidden',
              sizeClasses
            ]"
            @click.stop
          >
            <!-- 头部 -->
            <div v-if="showHeader" class="flex items-center justify-between p-6 border-b border-border">
              <h3 class="text-lg font-semibold">
                <slot name="header">{{ title }}</slot>
              </h3>
              <button
                v-if="showClose"
                @click="handleClose"
                class="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted transition-colors"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- 内容区域 -->
            <div class="p-6 overflow-y-auto" :class="{ 'max-h-[60vh]': showHeader || showFooter }">
              <slot />
            </div>

            <!-- 底部 -->
            <div v-if="showFooter" class="flex items-center justify-end space-x-3 p-6 border-t border-border">
              <slot name="footer">
                <button
                  @click="handleClose"
                  class="px-4 py-2 text-sm font-medium text-foreground bg-background border border-border rounded-lg hover:bg-muted transition-colors"
                >
                  取消
                </button>
                <button
                  @click="handleConfirm"
                  class="px-4 py-2 text-sm font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors"
                >
                  确定
                </button>
              </slot>
            </div>
          </div>
        </transition>
      </div>
    </transition>
  </teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  modelValue: boolean
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
  showHeader?: boolean
  showFooter?: boolean
  showClose?: boolean
  closeOnBackdrop?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  title: '提示',
  size: 'md',
  showHeader: true,
  showFooter: true,
  showClose: true,
  closeOnBackdrop: true
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
  close: []
}>()

const sizeClasses = computed(() => {
  const sizes = {
    sm: 'w-full max-w-md',
    md: 'w-full max-w-lg',
    lg: 'w-full max-w-2xl',
    xl: 'w-full max-w-4xl',
    full: 'w-full max-w-7xl'
  }
  return sizes[props.size]
})

const handleClose = () => {
  emit('update:modelValue', false)
  emit('close')
}

const handleConfirm = () => {
  emit('confirm')
}

const handleBackdropClick = () => {
  if (props.closeOnBackdrop) {
    handleClose()
  }
}
</script>

<style scoped>
/* 背景动画 */
.modal-backdrop-enter-active,
.modal-backdrop-leave-active {
  transition: opacity 0.3s ease;
}

.modal-backdrop-enter-from,
.modal-backdrop-leave-to {
  opacity: 0;
}

/* 弹窗翻转动画 */
.modal-content-enter-active {
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.modal-content-leave-active {
  transition: all 0.3s cubic-bezier(0.55, 0.055, 0.675, 0.19);
}

.modal-content-enter-from {
  opacity: 0;
  transform: perspective(1000px) rotateX(-60deg) scale(0.8);
}

.modal-content-leave-to {
  opacity: 0;
  transform: perspective(1000px) rotateX(60deg) scale(0.8);
}
</style>
