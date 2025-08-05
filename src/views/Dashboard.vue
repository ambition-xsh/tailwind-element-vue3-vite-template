<template>
  <div class="dashboard">
    <!-- 使用骨架屏 -->
    <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <skeleton-loader v-for="i in 4" :key="i" type="card" />
    </div>

    <!-- 实际内容 -->
    <div v-else>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <!-- 统计卡片 -->
        <div
          v-for="stat in stats"
          :key="stat.title"
          class="bg-card text-card-foreground rounded-lg shadow-sm p-6 border-l-4 transition-all duration-300 hover:shadow-md"
          :class="stat.color"
        >
          <div class="flex items-center justify-between">
            <div>
              <p class="text-muted-foreground text-sm">{{ stat.title }}</p>
              <p class="text-2xl font-bold mt-1">{{ stat.value }}</p>
              <p class="text-sm mt-2" :class="stat.trend > 0 ? 'text-green-600' : 'text-red-600'">
                {{ stat.trend > 0 ? '+' : '' }}{{ stat.trend }}%
              </p>
            </div>
            <div class="text-3xl" :class="stat.iconColor">
              <i :class="stat.icon"></i>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- 柱状图 -->
        <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-semibold mb-4">月度销售统计</h3>
          <bar-chart :data="barChartData" height="300px" />
        </div>

        <!-- 折线图 -->
        <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-semibold mb-4">访问量趋势</h3>
          <line-chart :data="lineChartData" height="300px" />
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- 饼图 -->
        <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
          <h3 class="text-lg font-semibold mb-4">用户分布</h3>
          <pie-chart :data="pieChartData" height="300px" />
        </div>

        <!-- 最近活动 -->
        <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6 lg:col-span-2">
          <h3 class="text-lg font-semibold mb-4">最近活动</h3>
          <div class="space-y-4">
            <div
              v-for="activity in activities"
              :key="activity.id"
              class="flex items-center space-x-3 p-3 hover:bg-muted rounded-lg transition-colors"
            >
              <div class="w-2 h-2 rounded-full" :class="activity.color"></div>
              <div class="flex-1">
                <p class="text-sm">{{ activity.content }}</p>
                <p class="text-xs text-muted-foreground">{{ activity.time }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 测试自定义弹窗 -->
      <div class="mt-6">
        <el-button type="primary" @click="showCustomModal = true">
          打开自定义弹窗
        </el-button>
      </div>
    </div>

    <!-- 自定义弹窗 -->
    <custom-modal
      v-model="showCustomModal"
      title="自定义弹窗示例"
      size="lg"
      @confirm="handleModalConfirm"
      @close="handleModalClose"
    >
      <div class="space-y-4">
        <p class="text-foreground">这是一个使用 Tailwind CSS 构建的自定义弹窗组件。</p>
        <p class="text-foreground">具有翻转动画效果，支持暗黑模式，完全响应式设计。</p>
        
        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 dark:bg-blue-900/20 dark:border-blue-800">
          <h4 class="font-semibold text-blue-800 dark:text-blue-200 mb-2">功能特性：</h4>
          <ul class="text-sm text-blue-700 dark:text-blue-300 space-y-1">
            <li>• 翻转进入/退出动画</li>
            <li>• 支持暗黑模式</li>
            <li>• 多种尺寸选择</li>
            <li>• 自定义头部和底部</li>
            <li>• 点击背景关闭</li>
          </ul>
        </div>
      </div>
    </custom-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import BarChart from '@/components/echartsComponent/BarChart.vue'
import LineChart from '@/components/echartsComponent/LineChart.vue'
import PieChart from '@/components/echartsComponent/PieChart.vue'
import SkeletonLoader from '@/components/common/SkeletonLoader.vue'
import CustomModal from '@/components/common/CustomModal.vue'
import { ElMessage } from 'element-plus'

const loading = ref(true)
const showCustomModal = ref(false)

const stats = ref([
  {
    title: '总用户数',
    value: '12,345',
    trend: 12.5,
    icon: 'fas fa-users',
    iconColor: 'text-blue-500',
    color: 'border-blue-500'
  },
  {
    title: '总订单数',
    value: '8,765',
    trend: 8.2,
    icon: 'fas fa-shopping-cart',
    iconColor: 'text-green-500',
    color: 'border-green-500'
  },
  {
    title: '总收入',
    value: '¥234,567',
    trend: -2.1,
    icon: 'fas fa-dollar-sign',
    iconColor: 'text-yellow-500',
    color: 'border-yellow-500'
  },
  {
    title: '活跃用户',
    value: '3,456',
    trend: 15.3,
    icon: 'fas fa-chart-line',
    iconColor: 'text-purple-500',
    color: 'border-purple-500'
  }
])

const barChartData = ref([
  { name: '1月', value: 120 },
  { name: '2月', value: 200 },
  { name: '3月', value: 150 },
  { name: '4月', value: 300 },
  { name: '5月', value: 250 },
  { name: '6月', value: 400 }
])

const lineChartData = ref([
  { name: '周一', value: 820 },
  { name: '周二', value: 932 },
  { name: '周三', value: 901 },
  { name: '周四', value: 934 },
  { name: '周五', value: 1290 },
  { name: '周六', value: 1330 },
  { name: '周日', value: 1320 }
])

const pieChartData = ref([
  { name: 'PC端', value: 335 },
  { name: '移动端', value: 310 },
  { name: '平板', value: 234 },
  { name: '其他', value: 135 }
])

const activities = ref([
  {
    id: 1,
    content: '用户张三完成了订单支付',
    time: '2分钟前',
    color: 'bg-green-500'
  },
  {
    id: 2,
    content: '新用户李四注册成功',
    time: '5分钟前',
    color: 'bg-blue-500'
  },
  {
    id: 3,
    content: '系统自动备份完成',
    time: '10分钟前',
    color: 'bg-yellow-500'
  },
  {
    id: 4,
    content: '管理员更新了系统配置',
    time: '15分钟前',
    color: 'bg-purple-500'
  }
])

const handleModalConfirm = () => {
  ElMessage.success('确认操作成功！')
  showCustomModal.value = false
}

const handleModalClose = () => {
  ElMessage.info('弹窗已关闭')
}

// 模拟数据加载
onMounted(() => {
  setTimeout(() => {
    loading.value = false
  }, 2000)
})
</script>

<style lang="scss" scoped>
.dashboard {
  .fas {
    font-family: 'Font Awesome 5 Free';
    font-weight: 900;
  }
}
</style>
