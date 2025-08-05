<template>
  <div class="user-management">
    <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold">用户管理</h2>
        <el-button type="primary" @click="handleAdd" v-permission="'user:add'">
          新增用户
        </el-button>
      </div>

      <!-- 搜索表单 -->
      <search-form :fields="searchFields" @search="handleSearch" @reset="handleReset" class="mb-6" />

      <!-- 用户表格 -->
      <data-table :columns="columns" :data="tableData" :loading="loading" />

      <!-- 分页 -->
      <pagination v-model:current-page="pagination.currentPage" v-model:page-size="pagination.pageSize"
        :total="pagination.total" @change="fetchData" class="mt-6" />
    </div>

    <!-- 用户表单弹窗 -->
    <user-dialog v-model="dialogVisible" :user-data="currentUser" @success="handleSuccess" />
  </div>
</template>

<script setup lang="ts">
import SearchForm from '@/components/elementComponent/SearchForm.vue'
import DataTable from '@/components/elementComponent/DataTable.vue'
import Pagination from '@/components/elementComponent/Pagination.vue'
import UserDialog from './components/UserDialog.vue'
import { ref, reactive, onMounted } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import type { TableColumn } from '@/types'

const loading = ref(false)
const dialogVisible = ref(false)
const currentUser = ref(null)

const searchFields: any = ref([
  {
    prop: 'username',
    label: '用户名',
    type: 'input',
    placeholder: '请输入用户名'
  },
  {
    prop: 'email',
    label: '邮箱',
    type: 'input',
    placeholder: '请输入邮箱'
  },
  {
    prop: 'status',
    label: '状态',
    type: 'select',
    options: [
      { label: '启用', value: 1 },
      { label: '禁用', value: 0 }
    ]
  }
])

const columns: TableColumn[] = [
  { prop: 'id', label: 'ID', width: 80 },
  { prop: 'username', label: '用户名' },
  { prop: 'email', label: '邮箱' },
  { prop: 'phone', label: '手机号' },
  {
    prop: 'status',
    label: '状态',
    formatter: (row) => row.status === 1 ? '启用' : '禁用'
  },
  { prop: 'createTime', label: '创建时间' },
  { prop: 'actions', label: '操作', width: 200 }
]

const tableData = ref([
  {
    id: 1,
    username: 'admin',
    email: 'admin@example.com',
    phone: '13800138000',
    status: 1,
    createTime: '2024-01-01 10:00:00'
  },
  {
    id: 2,
    username: 'user1',
    email: 'user1@example.com',
    phone: '13800138001',
    status: 1,
    createTime: '2024-01-02 10:00:00'
  }
])

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 2
})

const fetchData = async () => {
  loading.value = true
  try {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
  } finally {
    loading.value = false
  }
}

const handleSearch = (searchData: any) => {
  console.log('搜索条件:', searchData)
  fetchData()
}

const handleReset = () => {
  fetchData()
}

const handleAdd = () => {
  currentUser.value = null
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  currentUser.value = row
  dialogVisible.value = true
}

const handleDelete = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要删除该用户吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    ElMessage.success('删除成功')
    fetchData()
  } catch {
    // 用户取消
  }
}

const handleSuccess = () => {
  dialogVisible.value = false
  fetchData()
}

onMounted(() => {
  fetchData()
})
</script>
