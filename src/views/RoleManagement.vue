<template>
  <div class="role-management">
    <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold">角色管理</h2>
        <el-button
          type="primary"
          @click="handleAdd"
          v-permission="'role:add'"
        >
          新增角色
        </el-button>
      </div>

      <data-table
        :columns="columns"
        :data="tableData"
        :loading="loading"
      />
    </div>

    <!-- 角色表单弹窗 -->
    <simple-dialog
      v-model="dialogVisible"
      :title="dialogTitle"
      width="600px"
      @confirm="handleConfirm"
    >
      <el-form
        ref="formRef"
        :model="formData"
        :rules="rules"
        label-width="80px"
      >
        <el-form-item label="角色名称" prop="name">
          <el-input v-model="formData.name" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item label="角色描述" prop="description">
          <el-input
            v-model="formData.description"
            type="textarea"
            placeholder="请输入角色描述"
          />
        </el-form-item>
        <el-form-item label="权限配置">
          <el-tree
            ref="treeRef"
            :data="permissionTree"
            :props="{ children: 'children', label: 'label' }"
            show-checkbox
            node-key="id"
            :default-checked-keys="formData.permissions"
          />
        </el-form-item>
      </el-form>
    </simple-dialog>
  </div>
</template>

<script setup lang="ts">
import DataTable from '@/components/elementComponent/DataTable.vue'
import SimpleDialog from '@/components/elementComponent/SimpleDialog.vue'
import type { TableColumn } from '@/types'
import type { FormInstance, FormRules } from 'element-plus'
import { ref, reactive } from 'vue'
import { ElMessageBox, ElMessage } from 'element-plus'

const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('新增角色')
const formRef = ref<FormInstance>()
const treeRef = ref()

const columns: TableColumn[] = [
  { prop: 'id', label: 'ID', width: 80 },
  { prop: 'name', label: '角色名称' },
  { prop: 'description', label: '角色描述' },
  { prop: 'createTime', label: '创建时间' },
  { prop: 'actions', label: '操作', width: 200 }
]

const tableData = ref([
  {
    id: 1,
    name: '超级管理员',
    description: '拥有所有权限',
    createTime: '2024-01-01 10:00:00'
  },
  {
    id: 2,
    name: '普通用户',
    description: '基础权限',
    createTime: '2024-01-02 10:00:00'
  },
  {
    id: 3,
    name: '普通用户',
    description: '基础权限',
    createTime: '2024-01-02 10:00:00'
  },
  {
    id: 4,
    name: '普通用户',
    description: '基础权限',
    createTime: '2024-01-02 10:00:00'
  },
])

const formData = reactive({
  id: null,
  name: '',
  description: '',
  permissions: []
})

const rules: FormRules = {
  name: [
    { required: true, message: '请输入角色名称', trigger: 'blur' }
  ]
}

const permissionTree = ref([
  {
    id: 1,
    label: '用户管理',
    children: [
      { id: 11, label: '用户列表' },
      { id: 12, label: '新增用户' },
      { id: 13, label: '编辑用户' },
      { id: 14, label: '删除用户' }
    ]
  },
  {
    id: 2,
    label: '角色管理',
    children: [
      { id: 21, label: '角色列表' },
      { id: 22, label: '新增角色' },
      { id: 23, label: '编辑角色' },
      { id: 24, label: '删除角色' }
    ]
  },
])

const handleAdd = () => {
  dialogTitle.value = '新增角色'
  Object.assign(formData, {
    id: null,
    name: '',
    description: '',
    permissions: []
  })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑角色'
  Object.assign(formData, row)
  dialogVisible.value = true
}

const handleDelete = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要删除该角色吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    ElMessage.success('删除成功')
  } catch {
    // 用户取消
  }
}

const handleConfirm = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    const checkedKeys = treeRef.value.getCheckedKeys()
    formData.permissions = checkedKeys
    
    ElMessage.success(formData.id ? '更新成功' : '创建成功')
    dialogVisible.value = false
  } catch (error) {
    console.error('表单验证失败:', error)
  }
}
</script>
