<template>
  <div class="system-settings">
    <div class="bg-card text-card-foreground rounded-lg shadow-sm p-6">
      <h2 class="text-xl font-semibold mb-6">系统设置</h2>

      <el-tabs v-model="activeTab" class="settings-tabs">
        <el-tab-pane label="基础设置" name="basic">
          <el-form
            ref="basicFormRef"
            :model="basicSettings"
            :rules="basicRules"
            label-width="120px"
            class="max-w-2xl"
          >
            <el-form-item label="系统名称" prop="systemName">
              <el-input v-model="basicSettings.systemName" />
            </el-form-item>
            <el-form-item label="系统描述" prop="systemDesc">
              <el-input
                v-model="basicSettings.systemDesc"
                type="textarea"
                :rows="3"
              />
            </el-form-item>
            <el-form-item label="系统Logo">
              <el-upload
                class="logo-uploader"
                action="#"
                :show-file-list="false"
                :before-upload="beforeLogoUpload"
              >
                <img v-if="basicSettings.logo" :src="basicSettings.logo" class="logo" />
                <el-icon v-else class="logo-uploader-icon"><Plus /></el-icon>
              </el-upload>
            </el-form-item>
            <el-form-item label="版权信息" prop="copyright">
              <el-input v-model="basicSettings.copyright" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveBasicSettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="邮件设置" name="email">
          <el-form
            ref="emailFormRef"
            :model="emailSettings"
            :rules="emailRules"
            label-width="120px"
            class="max-w-2xl"
          >
            <el-form-item label="SMTP服务器" prop="smtpHost">
              <el-input v-model="emailSettings.smtpHost" />
            </el-form-item>
            <el-form-item label="SMTP端口" prop="smtpPort">
              <el-input-number v-model="emailSettings.smtpPort" :min="1" :max="65535" />
            </el-form-item>
            <el-form-item label="发送邮箱" prop="fromEmail">
              <el-input v-model="emailSettings.fromEmail" />
            </el-form-item>
            <el-form-item label="邮箱密码" prop="emailPassword">
              <el-input v-model="emailSettings.emailPassword" type="password" show-password />
            </el-form-item>
            <el-form-item label="启用SSL">
              <el-switch v-model="emailSettings.enableSSL" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveEmailSettings">保存设置</el-button>
              <el-button @click="testEmail">测试邮件</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <el-tab-pane label="安全设置" name="security">
          <el-form
            ref="securityFormRef"
            :model="securitySettings"
            label-width="120px"
            class="max-w-2xl"
          >
            <el-form-item label="密码最小长度">
              <el-input-number v-model="securitySettings.minPasswordLength" :min="6" :max="20" />
            </el-form-item>
            <el-form-item label="登录失败锁定">
              <el-switch v-model="securitySettings.enableLoginLock" />
            </el-form-item>
            <el-form-item label="最大失败次数" v-if="securitySettings.enableLoginLock">
              <el-input-number v-model="securitySettings.maxLoginAttempts" :min="3" :max="10" />
            </el-form-item>
            <el-form-item label="锁定时间(分钟)" v-if="securitySettings.enableLoginLock">
              <el-input-number v-model="securitySettings.lockDuration" :min="5" :max="60" />
            </el-form-item>
            <el-form-item label="强制HTTPS">
              <el-switch v-model="securitySettings.forceHttps" />
            </el-form-item>
            <el-form-item label="会话超时(分钟)">
              <el-input-number v-model="securitySettings.sessionTimeout" :min="30" :max="480" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveSecuritySettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { FormInstance, FormRules, UploadProps } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('basic')

// 基础设置
const basicFormRef = ref<FormInstance>()
const basicSettings = reactive({
  systemName: 'Vue Admin Framework',
  systemDesc: '基于Vue3的后台管理系统',
  logo: '',
  copyright: '© 2024 Vue Admin Framework. All rights reserved.'
})

const basicRules: FormRules = {
  systemName: [
    { required: true, message: '请输入系统名称', trigger: 'blur' }
  ]
}

// 邮件设置
const emailFormRef = ref<FormInstance>()
const emailSettings = reactive({
  smtpHost: 'smtp.qq.com',
  smtpPort: 587,
  fromEmail: '',
  emailPassword: '',
  enableSSL: true
})

const emailRules: FormRules = {
  smtpHost: [
    { required: true, message: '请输入SMTP服务器', trigger: 'blur' }
  ],
  fromEmail: [
    { required: true, message: '请输入发送邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱格式', trigger: 'blur' }
  ]
}

// 安全设置
const securityFormRef = ref<FormInstance>()
const securitySettings = reactive({
  minPasswordLength: 8,
  enableLoginLock: true,
  maxLoginAttempts: 5,
  lockDuration: 30,
  forceHttps: false,
  sessionTimeout: 120
})

const beforeLogoUpload: UploadProps['beforeUpload'] = (rawFile) => {
  if (rawFile.type !== 'image/jpeg' && rawFile.type !== 'image/png') {
    ElMessage.error('Logo必须是JPG或PNG格式!')
    return false
  } else if (rawFile.size / 1024 / 1024 > 2) {
    ElMessage.error('Logo大小不能超过2MB!')
    return false
  }
  return true
}

const saveBasicSettings = async () => {
  if (!basicFormRef.value) return
  
  try {
    await basicFormRef.value.validate()
    ElMessage.success('基础设置保存成功')
  } catch (error) {
    console.error('保存失败:', error)
  }
}

const saveEmailSettings = async () => {
  if (!emailFormRef.value) return
  
  try {
    await emailFormRef.value.validate()
    ElMessage.success('邮件设置保存成功')
  } catch (error) {
    console.error('保存失败:', error)
  }
}

const testEmail = () => {
  ElMessage.info('正在发送测试邮件...')
  // 模拟测试邮件
  setTimeout(() => {
    ElMessage.success('测试邮件发送成功')
  }, 2000)
}

const saveSecuritySettings = () => {
  ElMessage.success('安全设置保存成功')
}
</script>

<style lang="scss" scoped>
.settings-tabs {
  :deep(.el-tabs__content) {
    padding-top: 20px;
  }
}

.logo-uploader {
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

.logo-uploader-icon {
  font-size: 28px;
  color: hsl(var(--muted-foreground));
  width: 178px;
  height: 178px;
  text-align: center;
  line-height: 178px;
}

.logo {
  width: 178px;
  height: 178px;
  display: block;
}
</style>
