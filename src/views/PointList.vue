<template>
    <el-row>
        <el-col :span="4">
        </el-col>
        <el-col :span="16">
            <div style="text-align: center;">
                <h1>积分纪录</h1>
                <h2>余额:{{ balance }}</h2>
                <el-config-provider :locale="locale">
                    <el-table :data="tabledb" style="width: 100%" :row-class-name="tableRowClassName"
                        :default-sort="{ prop: 'created_at', order: 'descending' }">
                        <el-table-column label="性质" :formatter="xz" />
                        <el-table-column prop="amount" label="金额" sortable width="150" />
                        <el-table-column prop="reason" label="原因" />
                        <el-table-column prop="created_at" label="时间" width="150" sortable :formatter="nyr" />
                    </el-table>
                    <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize"
                        :page-sizes="[10, 20, 30, 40, 50]" layout="total, sizes, prev, pager, next, jumper"
                        :total="total" @size-change="handleSizeChange" @current-change="handleCurrentChange" />
                </el-config-provider>
            </div>
        </el-col>
        <el-col :span="4">
        </el-col>
    </el-row>


</template>

<script setup>
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import { ElMessage } from 'element-plus'
import { onMounted, ref } from 'vue'
import { getpointsbyuid, countpointswithid } from '@/apis/point'
import { getuserwithid } from '@/apis/users'



const locale = zhCn;
const total = ref(0);
const currentPage = ref(1)
const pageSize = ref(10)
const tabledb = ref([{}])
const balance = ref()

const handleSizeChange = (val) => {
    pageSize.value = val;
    getData(currentPage.value, val);
};
const handleCurrentChange = (val) => {
    currentPage.value = val;
    getData(val, pageSize.value);
};

const xz = (row) => {
    if (row.amount < 0) {
        return "减少"
    } else {
        return "增加"
    }
}

const tableRowClassName = (row) => {
    if (row.row.amount > 0) {
        return 'success-row'
    } else {
        return 'warning-row'
    }
}

const nyr = (row) => {
    return new Date(row.created_at).toLocaleDateString()
}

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

onMounted(async () => {
    try {
        const res = await getuserwithid(Object({
            id: parseInt(localStorage.getItem("pms_user_id")),
        }))
        balance.value = res.data.balance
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


</script>
<style>
.el-table .warning-row {
    --el-table-tr-bg-color: var(--el-color-warning-light-9);
}

.el-table .success-row {
    --el-table-tr-bg-color: var(--el-color-success-light-9);
}
</style>