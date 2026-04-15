<template>
  <el-row>
    <el-col :span="4"></el-col>
    <el-col :span="16">
      <div style="margin-top: 150px;">
        <el-form ref="formRef" :model="form" :rules="rules" label-width="86px">
          <el-form-item label="用户名" prop="login_name">
            <el-input v-model="form.login_name" placeholder="请输入登录名" prefix-icon="user"></el-input>
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="form.password" type="password" @keyup.enter="dologin(formRef)" placeholder="请输入密码"
              prefix-icon="lock">
            </el-input>
          </el-form-item>

          <el-form-item label>
            <el-button :loading="loading" type="primary" style="margin: 15px auto;" @click="dologin(formRef)">
              登录
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-col>
    <el-col :span="4"></el-col>
  </el-row>
</template>
<script setup>
import { ref } from 'vue'
import router from '@/router';
import { loginuser } from '@/apis/login'
import { ElMessage } from 'element-plus'

const formRef = ref(null)
const loading = ref(false)

const form = ref({
  login_name: '',
  password: ''
})

const rules = {
  login_name: [
    {
      required: true,
      message: '请输入登录名',
      trigger: ['blur']
    },
    {
      pattern: /^[a-zA-Z][a-zA-Z0-9_-]{2,20}$/,
      message: '登录名由英文字母开头的长度3-20位字母、数字或_组成',
      trigger: ['blur']
    }
  ],
  password: [
    {
      required: true,
      message: '请输入密码',
      trigger: ['blur']
    },
    {
      min: 8,
      max: 100,
      message: '请输入至少8个字符的密码',
      trigger: ['blur']
    }
  ]
}

const dologin = (formEl) => {
  formEl.validate(async (valid) => {
    if (!valid) return
    loading.value = true

    try {
      const res = await loginuser(Object(form.value))
      localStorage.setItem("pms_token", res.data.access_token);
      localStorage.setItem("pms_token_expires", res.data.access_token_expires_at);
      localStorage.setItem("pms_name", res.data.user.show_name);
      localStorage.setItem("pms_user_id", res.data.user.id);
      localStorage.setItem("pms_role", res.data.user.role);
      localStorage.setItem("pms_family_name", res.data.user.family_name);
      localStorage.setItem("pms_refresh_token", res.data.refresh_token);
      localStorage.setItem("pms_refresh_token_expires", res.data.refresh_token_expires_at);
    } catch (e) {
      if (e?.response?.data) {
        ElMessage({
          message: e.response.data,
          type: 'error',
          showClose: true
        })
      }
    } finally {
      loading.value = false
      router.push("/")
    }
  })
}
</script>
