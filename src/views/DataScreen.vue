<template>
  <div class="data-screen bg-background text-foreground min-h-screen p-4" ref="screenRef">
    <!-- 头部标题 -->
    <div class="text-center mb-8">
      <h1 class="text-4xl font-bold mb-2">数据可视化大屏</h1>
      <p class="text-muted-foreground">实时数据监控与分析</p>
    </div>

    <!-- 第一行 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">实时销售额</h3>
        <div class="text-3xl font-bold text-green-500 mb-2">¥1,234,567</div>
        <div class="text-sm text-muted-foreground">较昨日 +12.5%</div>
      </div>

      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">在线用户</h3>
        <div class="text-3xl font-bold text-yellow-500 mb-2">8,765</div>
        <div class="text-sm text-muted-foreground">较昨日 +8.2%</div>
      </div>

      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">订单总数</h3>
        <div class="text-3xl font-bold text-purple-500 mb-2">23,456</div>
        <div class="text-sm text-muted-foreground">较昨日 +15.3%</div>
      </div>
    </div>

    <!-- 第二行 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">销售趋势</h3>
        <mixed-chart :data="mixedChartData" height="350px" />
      </div>

      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">地区分布</h3>
        <pie-chart :data="regionData" height="350px" />
      </div>
    </div>

    <!-- 第三行 -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">产品销量排行</h3>
        <bar-chart :data="productRankData" height="300px" />
      </div>

      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">用户增长</h3>
        <line-chart :data="userGrowthData" height="300px" />
      </div>

      <div class="bg-card rounded-lg p-6">
        <h3 class="text-xl font-semibold mb-4 text-primary">实时监控</h3>
        <div class="space-y-4">
          <div class="flex justify-between items-center">
            <span class="text-foreground">CPU使用率</span>
            <div class="flex items-center">
              <div class="w-20 bg-muted rounded-full h-2 mr-2">
                <div class="bg-green-500 h-2 rounded-full" style="width: 65%"></div>
              </div>
              <span class="text-green-500">65%</span>
            </div>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-foreground">内存使用率</span>
            <div class="flex items-center">
              <div class="w-20 bg-muted rounded-full h-2 mr-2">
                <div class="bg-yellow-500 h-2 rounded-full" style="width: 78%"></div>
              </div>
              <span class="text-yellow-500">78%</span>
            </div>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-foreground">磁盘使用率</span>
            <div class="flex items-center">
              <div class="w-20 bg-muted rounded-full h-2 mr-2">
                <div class="bg-red-500 h-2 rounded-full" style="width: 45%"></div>
              </div>
              <span class="text-red-500">45%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import BarChart from '@/components/echartsComponent/BarChart.vue'
import LineChart from '@/components/echartsComponent/LineChart.vue'
import PieChart from '@/components/echartsComponent/PieChart.vue'
import MixedChart from '@/components/echartsComponent/MixedChart.vue'

const screenRef = ref<HTMLElement>()

// 图表数据
const mixedChartData = ref({
  categories: ['1月', '2月', '3月', '4月', '5月', '6月'],
  barData: [120, 200, 150, 300, 250, 400],
  lineData: [20, 30, 25, 45, 35, 60]
})

const regionData = ref([
  { name: '华东', value: 335 },
  { name: '华南', value: 310 },
  { name: '华北', value: 234 },
  { name: '华中', value: 135 },
  { name: '西南', value: 148 },
  { name: '西北', value: 99 }
])

const productRankData = ref([
  { name: '产品A', value: 320 },
  { name: '产品B', value: 280 },
  { name: '产品C', value: 240 },
  { name: '产品D', value: 200 },
  { name: '产品E', value: 160 }
])

const userGrowthData = ref([
  { name: '1月', value: 1200 },
  { name: '2月', value: 1800 },
  { name: '3月', value: 2400 },
  { name: '4月', value: 3200 },
  { name: '5月', value: 4100 },
  { name: '6月', value: 5200 }
])

// 自适应处理
const handleResize = () => {
  // 触发图表重新渲染
  window.dispatchEvent(new Event('resize'))
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})
</script>

<style lang="scss" scoped>
.data-screen {
  background: linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--background)) 100%);
  min-height: 100vh;
}
</style>
