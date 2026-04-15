<template>
  <h1 style="text-align: center;">积分</h1>
  <el-row>
    <el-col :span="4">
    </el-col>
    <el-col :span="16">
      <div>
        <el-form ref="formRef" :model="form" label-width="auto" :rules="rules">
          <el-form-item label="家庭成员" prop="to_user_id">
            <el-select v-model="form.to_user_id" placeholder="请选择人员" size="large">
              <el-option v-for="item in to_user" :key="item.id" :label="item.show_name" :value="item.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="种类">
            <el-radio-group v-model="zf">
              <el-radio value="1">增加</el-radio>
              <el-radio value="-1">减少</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="原因" prop="reason">
            <el-select v-model="form.reason" filterable allow-create default-first-option placeholder="请输入原因">
              <el-option v-for="item in options" :key="item" :label="item" :value="item" />
            </el-select>
          </el-form-item>

          <el-form-item label=" 积分" prop="amount">
            <el-slider v-model="form.amount" :min="1" :max="10" show-stops :marks="marks" />
          </el-form-item>
          <el-form-item label>
            <el-button style="margin: 20px auto;" :loading="loading" type="primary"
              @click="onSubmit(formRef)">提交</el-button>
          </el-form-item>
        </el-form>
      </div>
    </el-col>
    <el-col :span="4">
    </el-col>
  </el-row>
  <el-config-provider :locale="locale">
    <el-table :data="tabledb" style="width: 80%;text-align: center; margin: auto;" :row-class-name="tableRowClassName"
      :default-sort="{ prop: 'created_at', order: 'descending' }">
      <el-table-column label="性质" :formatter="xz" />
      <el-table-column prop="amount" label="金额" sortable />
      <el-table-column prop="reason" label="原因" width="350" />
      <el-table-column prop="created_at" label="时间" width="100" sortable :formatter="nyr" />
      <el-table-column label="操作">
        <template #default="scope">
          <el-button link type="primary" size="small" @click="sc(scope.row)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[10, 20, 30, 40, 50]"
      layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
      @current-change="handleCurrentChange" style="width: 80%;text-align: center; margin: auto;" />
  </el-config-provider>
</template>

<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref, reactive } from 'vue'
import { getfamilyuser } from '@/apis/users'
import { createpoint, delpoint } from '@/apis/point'
import { getpointsbyuid, countpointswithid } from '@/apis/point'
import zhCn from 'element-plus/es/locale/lang/zh-cn'


const locale = zhCn;
const total = ref(0);
const options = ["做家务", "测试100分", "测试第一名", "跳100下",
  "跳100下第一名", "充值5元", "充值10元", "九点前完成任务",
  "跳绳第一名", "乒乓球练的好"]
const marks = reactive({
  1: {
    style: {
      color: '#1989FA',
    },
    label: '1',
  },
  2: '2',
  3: '3',
  4: '4',
  5: {
    style: {
      color: '#1989FA',
    },
    label: '5',
  },
  6: '6',
  7: '7',
  8: '8',
  9: '9',
  10: {
    style: {
      color: '#1989FA',
    },
    label: '10',
  },
})
const sc = (x) => {
  ElMessageBox.confirm(
    '是否确认删除？',
    '删除',
    {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning',
      center: true,
    }
  ).then(async () => {
    try {
      await delpoint(Object({
        point_id: x.id,
        user_id: parseInt(localStorage.getItem("pms_user_id")),
        family_name: localStorage.getItem("pms_family_name"),
        show_name: x.reason.split("--")[0],
        amount: x.amount,
        opposite: x.opposite
      }))
    } catch (e) {
      if (e?.response?.data) {
        ElMessage({
          message: e.response.data,
          type: 'error',
          showClose: true
        })
      }
    } finally {
      ElMessage({
        message: '删除成功',
        type: 'success',
        showClose: true
      })
    }
    try {
      await getData(currentPage.value, pageSize.value)
    } catch (e) {
      if (e?.response?.data) {
        ElMessage({
          message: e.response.data,
          type: 'error',
          showClose: true
        })
      }
    }
  }).catch(() => { })




};
const handleSizeChange = (val) => {
  pageSize.value = val;
  getData(currentPage.value, val);
};
const handleCurrentChange = (val) => {
  currentPage.value = val;
  getData(val, pageSize.value);
};

const currentPage = ref(1)
const pageSize = ref(10)
const loading = ref(false)
const formRef = ref(null)
const to_user = ref([])
const tabledb = ref([{}])
const zf = ref('1')

const rules = reactive({
  to_user_id: [
    {
      required: true,
      message: '请选择人员',
      trigger: 'blur',
    },
  ],
  reason: [
    {
      required: true,
      message: '请输入原因',
      trigger: 'blur',
    },
  ],
})

const nyr = (row) => {
  return new Date(row.created_at).toLocaleDateString()
}
const xz = (row) => {
  if (row.amount > 0) {
    return "增加"
  } else {
    return "减少"
  }
}
const tableRowClassName = (row) => {
  if (row.row.amount < 0) {
    return 'success-row'
  } else {
    return 'warning-row'
  }
}

const form = ref({
  to_user_id: "",
  reason: "",
  amount: 1,
  from_user_id: ""
})

onMounted(async () => {
  try {
    const res = await getfamilyuser(Object({
      family_name: localStorage.getItem("pms_family_name"),
      id: parseInt(localStorage.getItem("pms_user_id"))
    }))
    to_user.value = res.data.slice()
  } catch (e) {
    if (e?.response?.data) {
      ElMessage({
        message: e.response.data,
        type: 'error',
        showClose: true
      })
    }
  }

  try {
    const res = await countpointswithid(Object({
      user_id: parseInt(localStorage.getItem("pms_user_id")),
    }))
    total.value = res.data
  } catch (e) {
    if (e?.response?.data) {
      ElMessage({
        message: e.response.data,
        type: 'error',
        showClose: true
      })
    }
  }

  try {
    await getData(currentPage.value, pageSize.value)
  } catch (e) {
    if (e?.response?.data) {
      ElMessage({
        message: e.response.data,
        type: 'error',
        showClose: true
      })
    }
  }

})

const getData = async (page, pageSize) => {
  try {
    const res = await getpointsbyuid(Object({
      user_id: parseInt(localStorage.getItem("pms_user_id")),
      limit: pageSize,
      offset: (page - 1) * pageSize,
      order_by: "created_at_desc",
    }))
    tabledb.value = res.data
  } catch (e) {
    if (e?.response?.data) {
      ElMessage({
        message: e.response.data,
        type: 'error',
        showClose: true
      })
    }
  }
}

const onSubmit = (formEl) => {
  formEl.validate(async (valid) => {
    if (!valid) return
    loading.value = true
    try {
      form.value.from_user_id = parseInt(localStorage.getItem("pms_user_id"))
      form.value.amount = form.value.amount * zf.value
      await createpoint(Object(form.value))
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
      form.value.to_user_id = ""
      form.value.amount = 1
      form.value.reason = ""
      zf.value = "1"
      loading.value = false
      getData(currentPage.value, pageSize.value);
    }
  })
}
</script>

<style>
.el-table .warning-row {
  --el-table-tr-bg-color: var(--el-color-warning-light-9);
}

.el-table .success-row {
  --el-table-tr-bg-color: var(--el-color-success-light-9);
}
</style>