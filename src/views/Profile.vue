<template>
  <div class="profile">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- 用户信息卡片 -->
      <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
        <div class="text-center">
          <el-avatar :size="80" :src="userInfo.avatar" class="mb-4" />
          <h3 class="text-xl font-semibold mb-2">{{ userInfo.username }}</h3>
          <p class="text-muted-foreground mb-4">{{ userInfo.email }}</p>
          <el-button type="primary" @click="showEditDialog = true">编辑资料</el-button>
        </div>

        <div class="mt-6 space-y-3">
          <div class="flex justify-between">
            <span class="text-muted-foreground">注册时间</span>
            <span>{{ userInfo.createTime }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-muted-foreground">最后登录</span>
            <span>{{ userInfo.lastLogin }}</span>
          </div>
          <div class="flex justify-between">
            <span class="text-muted-foreground">登录次数</span>
            <span>{{ userInfo.loginCount }}</span>
          </div>
        </div>
      </div>

      <!-- 修改密码 -->
      <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
        <h3 class="text-lg font-semibold mb-4">修改密码</h3>
        <el-form ref="passwordFormRef" :model="passwordForm" :rules="passwordRules" label-width="100px">
          <el-form-item label="原密码" prop="oldPassword">
            <el-input v-model="passwordForm.oldPassword" type="password" show-password />
          </el-form-item>
          <el-form-item label="新密码" prop="newPassword">
            <el-input v-model="passwordForm.newPassword" type="password" show-password />
          </el-form-item>
          <el-form-item label="确认密码" prop="confirmPassword">
            <el-input v-model="passwordForm.confirmPassword" type="password" show-password />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="changePassword">修改密码</el-button>
          </el-form-item>
        </el-form>
      </div>

      <!-- 操作日志 -->
      <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
        <h3 class="text-lg font-semibold mb-4">最近操作</h3>
        <div class="space-y-3">
          <div v-for="log in operationLogs" :key="log.id"
            class="flex items-center space-x-3 p-3 hover:bg-muted rounded-lg transition-colors">
            <div class="w-2 h-2 rounded-full bg-blue-500"></div>
            <div class="flex-1">
              <p class="text-sm">{{ log.operation }}</p>
              <p class="text-xs text-muted-foreground">{{ log.time }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 编辑资料弹窗 -->
    <simple-dialog v-model="showEditDialog" title="编辑资料" width="500px" @confirm="updateProfile">
      <el-form ref="profileFormRef" :model="profileForm" :rules="profileRules" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="profileForm.username" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="profileForm.email" />
        </el-form-item>
        <el-form-item label="手机号" prop="phone">
          <el-input v-model="profileForm.phone" />
        </el-form-item>
        <el-form-item label="头像">
          <el-upload class="avatar-uploader" action="#" :show-file-list="false" :before-upload="beforeAvatarUpload">
            <img v-if="profileForm.avatar" :src="profileForm.avatar" class="avatar" />
            <el-icon v-else class="avatar-uploader-icon">
              <Plus />
            </el-icon>
          </el-upload>
        </el-form-item>
      </el-form>
    </simple-dialog>
  </div>
</template>

<script setup lang="ts">
import SimpleDialog from '@/components/elementComponent/SimpleDialog.vue'
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

const showEditDialog = ref(false)
const passwordFormRef = ref()
const profileFormRef = ref()

const userInfo = reactive({
  username: 'admin',
  email: 'admin@example.com',
  avatar: '/placeholder.svg?height=80&width=80',
  createTime: '2024-01-01',
  lastLogin: '2024-01-15 10:30:00',
  loginCount: 156
})

const passwordForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const profileForm = reactive({
  username: 'admin',
  email: 'admin@example.com',
  phone: '13800138000',
  avatar: '/placeholder.svg?height=80&width=80'
})

const passwordRules = {
  oldPassword: [
    { required: true, message: '请输入原密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== passwordForm.newPassword) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

const profileRules: any = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
}

const operationLogs = ref([
  {
    id: 1,
    operation: '登录系统',
    time: '2024-01-15 10:30:00'
  },
  {
    id: 2,
    operation: '修改用户信息',
    time: '2024-01-15 09:15:00'
  },
  {
    id: 3,
    operation: '查看数据报表',
    time: '2024-01-14 16:20:00'
  },
  {
    id: 4,
    operation: '导出用户数据',
    time: '2024-01-14 14:30:00'
  }
])

const changePassword = async () => {
  if (!passwordFormRef.value) return

  try {
    await passwordFormRef.value.validate()
    ElMessage.success('密码修改成功')
    Object.assign(passwordForm, {
      oldPassword: '',
      newPassword: '',
      confirmPassword: ''
    })
  } catch (error) {
    console.error('密码修改失败:', error)
  }
}

const updateProfile = async () => {
  if (!profileFormRef.value) return

  try {
    await profileFormRef.value.validate()
    Object.assign(userInfo, profileForm)
    ElMessage.success('资料更新成功')
    showEditDialog.value = false
  } catch (error) {
    console.error('资料更新失败:', error)
  }
}

const beforeAvatarUpload = (rawFile) => {
  if (rawFile.type !== 'image/jpeg' && rawFile.type !== 'image/png') {
    ElMessage.error('头像必须是JPG或PNG格式!')
    return false
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('头像大小不能超过2MB!')
    return false
  }
  return true
}
</script>

<style lang="scss" scoped>
.avatar-uploader {
  :deep(.el-upload) {
    border: 1px dashed hsl(var(--border));
    border-radius: var(--radius);
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: var(--el-transition-duration-fast);

    &:hover {
      border-color: hsl(var(--primary));
    }
  }
}

.avatar-uploader-icon {
  font-size: 28px;
  color: hsl(var(--muted-foreground));
  width: 100px;
  height: 100px;
  text-align: center;
  line-height: 100px;
}

.avatar {
  width: 100px;
  height: 100px;
  display: block;
}
</style>
