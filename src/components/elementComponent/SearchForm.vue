<template>
  <div class="search-form">
    <el-form
      ref="formRef"
      :model="formData"
      :inline="true"
      label-width="80px"
    >
      <el-form-item
        v-for="field in fields"
        :key="field.prop"
        :label="field.label"
        :prop="field.prop"
      >
        <el-input
          v-if="field.type === 'input'"
          v-model="formData[field.prop]"
          :placeholder="field.placeholder"
          clearable
        />
        <el-select style="width: 160px;"
          v-else-if="field.type === 'select'"
          v-model="formData[field.prop]"
          :placeholder="field.placeholder || '请选择'"
        >
          <el-option
            v-for="option in field.options"
            :key="option.value"
            :label="option.label"
            :value="option.value"
          />
        </el-select>
        <el-date-picker
          v-else-if="field.type === 'date'"
          v-model="formData[field.prop]"
          type="date"
          :placeholder="field.placeholder || '请选择日期'"
        />
        <el-date-picker
          v-else-if="field.type === 'daterange'"
          v-model="formData[field.prop]"
          type="daterange"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'
import type { FormInstance } from 'element-plus'

interface SearchField {
  prop: string
  label: string
  type: 'input' | 'select' | 'date' | 'daterange'
  placeholder?: string
  options?: Array<{ label: string; value: any }>
}

const props = defineProps<{
  fields: SearchField[]
}>()

const emit = defineEmits<{
  search: [data: Record<string, any>]
  reset: []
}>()

const formRef = ref<FormInstance>()
const formData = ref<Record<string, any>>({})

// 初始化表单数据
watchEffect(() => {
  const data: Record<string, any> = {}
  props.fields.forEach(field => {
    data[field.prop] = ''
  })
  formData.value = data
})

const handleSearch = () => {
  emit('search', formData.value)
}

const handleReset = () => {
  formRef.value?.resetFields()
  emit('reset')
}
</script>
