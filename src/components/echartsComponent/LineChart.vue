<template>
  <div ref="chartRef" :style="{ height }" class="line-chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import type { ChartData } from '@/types'
import { ref, onMounted, onUnmounted, watch } from 'vue'

const props = withDefaults(defineProps<{
  data: ChartData[]
  height?: string
}>(), {
  height: '400px'
})

const chartRef = ref<HTMLElement>()
let chartInstance: echarts.ECharts | null = null

const initChart = () => {
  if (!chartRef.value) return
  
  chartInstance = echarts.init(chartRef.value)
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.data.map(item => item.name)
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '数值',
        type: 'line',
        stack: 'Total',
        smooth: true,
        data: props.data.map(item => item.value),
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(24, 141, 240, 0.6)' },
            { offset: 1, color: 'rgba(24, 141, 240, 0.1)' }
          ])
        },
        lineStyle: {
          color: '#188df0'
        },
        itemStyle: {
          color: '#188df0'
        }
      }
    ]
  }
  
  chartInstance.setOption(option)
}

const resizeChart = () => {
  chartInstance?.resize()
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', resizeChart)
})

onUnmounted(() => {
  window.removeEventListener('resize', resizeChart)
  chartInstance?.dispose()
})

watch(() => props.data, () => {
  if (chartInstance) {
    const option = chartInstance.getOption()
    option.xAxis[0].data = props.data.map(item => item.name)
    option.series[0].data = props.data.map(item => item.value)
    chartInstance.setOption(option)
  }
}, { deep: true })
</script>
