<template>
  <div class="data-table">
    <el-table :data="data" :loading="loading" border style="width: 100%">
      <el-table-column v-for="column in columns" :key="column.prop" :prop="column.prop" :label="column.label"
        :width="column.width" :formatter="column.formatter">
        <template #default="{ row }" v-if="column.prop === 'actions'">
          <el-button type="primary" size="small" @click="$emit('edit', row)" v-permission="'user:edit'">
            编辑
          </el-button>
          <el-button type="danger" size="small" @click="$emit('delete', row)" v-permission="'user:delete'">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from '@/types'

defineProps<{
  columns: TableColumn[]
  data: any[]
  loading?: boolean
}>()

defineEmits<{
  edit: [row: any]
  delete: [row: any]
}>()
</script>
