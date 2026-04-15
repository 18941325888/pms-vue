<template>
    <h1 style="text-align: center;margin-top: 50px;"> 奖品列表</h1>

    <el-row>
        <el-col :span="4">
        </el-col>
        <el-col :span="16">
            <p style="text-align: right; margin-bottom: 10px;">
                <el-button type="primary" @click="tianjia()">添加奖品</el-button>
            </p>
            <el-table :data="showdata" border style="width: 100%;">
                <el-table-column prop="name" label="名称" align="center">
                    <template #default="scope">
                        <el-input v-model="scope.row.name" />
                    </template>
                </el-table-column>
                <el-table-column prop="count" label="数量" width="100" align="center">
                    <template #default="scope">
                        <el-input v-model="scope.row.count" type="number" />
                    </template>
                </el-table-column>
                <el-table-column prop="price" label="价值" width="100" align="center">
                    <template #default="scope">
                        <el-input v-model="scope.row.price" type="number" />
                    </template>
                </el-table-column>
                <el-table-column prop="is_join" label="是否加入抽奖" width="150" align="center">
                    <template #default="scope">
                        <el-switch v-model="scope.row.is_join" active-text="是" inactive-text="否" />
                    </template>
                </el-table-column>
                <el-table-column label="抽中概率" width="150" align="center">
                    <template #default="scope">
                        <div v-if=scope.row.is_join> {{ (scope.row.count / sum * 100).toFixed(2) }}%</div>
                        <div v-else> 0%</div>
                    </template>
                </el-table-column>
                <el-table-column label="操作" min-width="150" fixed="right" align="center">
                    <template #default="scope">
                        <el-button size="small" @click="handleEdit(scope.row)">
                            修改
                        </el-button>
                        <el-button size="small" type="danger" @click="handleDelete(scope.row.id)">
                            删除
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>
            <p style="text-align: center;">总计 {{ total }} 条</p>
        </el-col>
        <el-col :span="4">
        </el-col>
    </el-row>

    <el-dialog v-model="outerVisible" title="添加奖品" width="500" center>
        <el-form :model="form">
            <el-form-item label="名称" :label-width="formLabelWidth">
                <el-input v-model="form.name" />
            </el-form-item>
            <el-form-item label="数量" :label-width="formLabelWidth">
                <el-input v-model="form.count" type="number" />
            </el-form-item>
            <el-form-item label="价值" :label-width="formLabelWidth">
                <el-input v-model="form.price" type="number" />
            </el-form-item>
            <el-form-item label="是否加入抽奖" :label-width="formLabelWidth">
                <el-switch v-model="form.is_join" active-text="是" inactive-text="否" />
            </el-form-item>
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="outerVisible = false">取消</el-button>
                <el-button type="primary" @click="add()">
                    添加
                </el-button>
            </div>
        </template>
    </el-dialog>



</template>
<script setup>
import { listlottery, createlottery, dellottery, sumlottery, updatelottery } from '@/apis/lottery'
import { onMounted, ref, watch } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus'

const total = ref(0)
const showdata = ref([{}])
const sum = ref(0)


const outerVisible = ref(false)

const formLabelWidth = '120px'

const form = ref({
    name: '',
    count: 0,
    price: 0,
    is_join: false,
})

const tianjia = () => {
    outerVisible.value = true
}

const add = async () => {
    try {
        await createlottery(Object({
            name: form.value.name,
            count: parseInt(form.value.count),
            price: parseInt(form.value.price),
            is_join: form.value.is_join,
        }))
        outerVisible.value = false
        ElMessage({
            message: '添加完成',
            type: 'success',
            showClose: true
        })
        list()
    } catch (e) {
        if (e?.response?.data) {
            ElMessage({
                message: e.response.data,
                type: 'error',
                showClose: true
            })
        }
    }
    outerVisible.value = false
}

watch(
    () => showdata, (newValue, oldValue) => {
        console.log(newValue)
        console.log(oldValue)
    },
    { deep: true }
)


const list = async () => {
    try {
        const res = await listlottery()
        showdata.value = res.data
        total.value = showdata.value.length
        const res1 = await sumlottery()
        sum.value = res1.data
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

const handleEdit = async (row) => {
    try {
        await updatelottery(Object({
            name: row.name,
            count: parseInt(row.count),
            price: parseInt(row.price),
            is_join: row.is_join,
            id: row.id
        }))
        ElMessage({
            message: '修改完成',
            type: 'success',
            showClose: true
        })
        list()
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
const handleDelete = async (id) => {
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
            const res = await dellottery(id)
            ElMessage({
                message: res.data,
                type: 'success',
                showClose: true
            })
            list()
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
}

onMounted(() => { list() })


</script>