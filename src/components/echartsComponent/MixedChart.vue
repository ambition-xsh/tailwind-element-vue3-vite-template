<template>
  <div ref="chartRef" :style="{ height }" class="mixed-chart"></div>
</template>

<script setup lang="ts">
import * as echarts from 'echarts'
import { ref, onMounted, onUnmounted, watch } from 'vue'

interface MixedChartData {
  categories: string[]
  barData: number[]
  lineData: number[]
}

const props = withDefaults(defineProps<{
  data: MixedChartData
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
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        crossStyle: {
          color: '#999'
        }
      }
    },
    legend: {
      data: ['柱状图', '折线图']
    },
    xAxis: [
      {
        type: 'category',
        data: props.data.categories,
        axisPointer: {
          type: 'shadow'
        }
      }
    ],
    yAxis: [
      {
        type: 'value',
        name: '柱状图',
        min: 0,
        axisLabel: {
          formatter: '{value}'
        }
      },
      {
        type: 'value',
        name: '折线图',
        min: 0,
        axisLabel: {
          formatter: '{value}'
        }
      }
    ],
    series: [
      {
        name: '柱状图',
        type: 'bar',
        data: props.data.barData,
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#83bff6' },
            { offset: 0.5, color: '#188df0' },
            { offset: 1, color: '#188df0' }
          ])
        }
      },
      {
        name: '折线图',
        type: 'line',
        yAxisIndex: 1,
        data: props.data.lineData,
        smooth: true,
        lineStyle: {
          color: '#ff7f50'
        },
        itemStyle: {
          color: '#ff7f50'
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
    option.xAxis[0].data = props.data.categories
    option.series[0].data = props.data.barData
    option.series[1].data = props.data.lineData
    chartInstance.setOption(option)
  }
}, { deep: true })
</script>
