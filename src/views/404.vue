<template>
  <div class="not-found min-h-screen flex items-center justify-center bg-background text-foreground">
    <div class="text-center">
      <div class="mb-8">
        <img
          src="/placeholder.svg?height=300&width=400"
          alt="404"
          class="mx-auto"
        />
      </div>
      <h1 class="text-6xl font-bold mb-4">404</h1>
      <p class="text-xl text-muted-foreground mb-8">抱歉，您访问的页面不存在</p>
      <div class="space-x-4">
        <el-button type="primary" @click="goHome">返回首页</el-button>
        <el-button @click="goBack">返回上页</el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}
</script>
