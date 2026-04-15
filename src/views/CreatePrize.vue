<template>
  <div>
    <h1 style="text-align: center;margin-top: 50px;">创建奖品</h1>
    <el-row>
      <el-col :span="4">
      </el-col>
      <el-col :span="16">
        <el-form ref="formRef" :model="form" label-width="auto" :rules="rules">
          <el-form-item label="奖品名称" prop="name">
            <el-input v-model="form.name" placeholder="请输入奖品名称" />
          </el-form-item>
          <el-form-item label="价格" prop="price">
            <el-input-number v-model="form.price" :min="1" />
          </el-form-item>
          <el-form-item label="奖品名库存" prop="count">
            <el-input-number v-model="form.count" :min="1" />
          </el-form-item>
          <el-form-item label="奖品图片" prop="picture">
            <el-upload ref="uploadRef" :auto-upload="false" accept="image/*" list-type="picture-card"
              v-model:file-list="form.picture" :show-file-list="true" multiple :limit="7"
              :on-preview="handlePictureCardPreview" :on-change="handleChange">
              <el-icon>
                <Plus />
              </el-icon>
              <template #tip>
                <div class="el-upload__tip text-red">
                  <el-text class="mx-1" type="danger">最多上传7张图片，只支持jpg和png格式</el-text>
                </div>
              </template>
            </el-upload>
          </el-form-item>
          <el-form-item label="说明">
            <el-input v-model="form.remark" type="textarea" placeholder="请输入奖品说明" />
          </el-form-item>
          <el-form-item label>
            <el-button class="w100p" style="margin: 20px auto;" :loading="loading" type="primary"
              @click="onSubmit(formRef)">添加</el-button>
          </el-form-item>
        </el-form>
      </el-col>
      <el-col :span="4">
      </el-col>
    </el-row>

  </div>

  <el-image-viewer v-if="showImageView" :url-list="ImageViewUrl" @close="showImageView = false"></el-image-viewer>

</template>

<script setup>
import { ref, reactive } from 'vue'
import { createprize } from '@/apis/prize'
import { ElMessage } from 'element-plus'



const ImageViewUrl = ref([])
const showImageView = ref(false)
const uploadRef = ref()
const loading = ref(false)
const formRef = ref(null)
const form = reactive({
  name: "",
  remark: "",
  price: 1,
  picture: [],
  count: 1
})
const rules = reactive({
  name: [
    {
      required: true,
      message: '请输入奖品名称',
      trigger: 'blur',
    },
  ],
  price: [
    {
      required: true,
      message: '请输入奖品价格',
      trigger: 'blur',
    }
  ],
  count: [
    {
      required: true,
      message: '请输入奖品价格',
      trigger: 'blur',
    }
  ],
  picture: [
    {
      required: true,
      message: '请选择奖品图片',
      trigger: 'blur',
    }
  ],
})

const handlePictureCardPreview = () => {
  ImageViewUrl.value = form.picture.map(file => { return file.url })
  showImageView.value = true
}
const allowedFileTypes = [
  "image/png", // PNG images
  "image/jpeg", // JPG images
];
const handleChange = (uploadFile, uploadFiles) => {
  let fileMaxSize = 1024 * 1024 * 3;//3MB
  for (let key in uploadFiles) {
    if (uploadFiles[key].size > fileMaxSize) {
      ElMessage.error("文件不能大于3MB！");
      uploadFiles.splice(key, 1)
    } else if (uploadFiles[key].size <= 0) {
      ElMessage.error("文件不能为0kb！");
      uploadFiles.splice(key, 1)
    }
    if (!allowedFileTypes.includes(uploadFiles[key].raw.type)) {
      ElMessage.error("只支持jpg和png格式");
      uploadFiles.splice(key, 1)
    }
  }
}
const onSubmit = (formEl) => {

  formEl.validate(async (valid) => {
    if (!valid) return
    try {
      var formData = new FormData()

      for (let key in form.picture) {
        formData.append("uploadfile", form.picture[key].raw)
      }
      for (let key in form) {
        if (key == "picture") {
          continue
        }
        formData.append(key, form[key])
      }
      await createprize(formData)
      ElMessage({
        message: '添加完成',
        type: 'success',
        showClose: true
      })
    } catch (e) {
      if (e?.response?.data) {
        ElMessage({
          message: e.response.data,
          type: 'error',
          showClose: true
        })
      }
    } finally {
      form.count = 1
      form.price = 1
      form.picture = []
      form.name = ''
      form.remark = ""
    }
  })
}
</script>
