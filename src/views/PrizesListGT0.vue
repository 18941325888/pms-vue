<template>
    <h1 style="text-align: center;margin-top: 30px;"> 奖品列表</h1>

    <el-row>
        <el-col :span="4">
        </el-col>
        <el-col :span="16">
            <el-descriptions class="margin-top" :column="3" border v-for="data in showdata" :key="data.id">
                <el-descriptions-item width="250px">
                    <template #label>
                        <div class="cell-item">
                            奖品名称
                        </div>
                    </template>
                    {{ data.name }}
                </el-descriptions-item>
                <el-descriptions-item width="100px">
                    <template #label>
                        <div class="cell-item">
                            价格
                        </div>
                    </template>
                    {{ data.price }}
                </el-descriptions-item>
                <el-descriptions-item width="100px">
                    <template #label>
                        <div class="cell-item">
                            库存
                        </div>
                    </template>
                    {{ data.count }}
                </el-descriptions-item>
                <el-descriptions-item :span="3">
                    <template #label>
                        <div class="cell-item">
                            奖品图片
                        </div>
                    </template>
                    <el-carousel height="150px" style="text-align: center;">
                        <el-carousel-item v-for="item in data.pictures" :key="item">
                            <el-image :zoom-rate="1.2" :max-scale="7" :min-scale="0.2" fit="cover" preview-teleported
                                style="width: 450px; height: 300px" :src="item" :preview-src-list="data.pictures" />
                        </el-carousel-item>
                    </el-carousel>
                </el-descriptions-item>
                <el-descriptions-item :span="2">
                    <template #label>
                        <div class="cell-item">
                            说明
                        </div>
                    </template>
                    {{ data.remark }} <el-button type="primary" style="float: right; margin-left: 15px;" plain
                        @click="duihuan(data)">兑换</el-button>
                    <el-button type="primary" v-if="role == 'master'" style="float: right;margin-left: 15px;" plain
                        @click="sc(data.id)">删除</el-button>
                    <el-button type="primary" v-if="role == 'master'" style="float: right;" plain
                        @click="xg(data)">修改</el-button>
                </el-descriptions-item>



            </el-descriptions>
            <el-pagination v-model:current-page="currentPage" v-model:page-size="pageSize" :page-sizes="[3, 5, 10]"
                layout="total, sizes, prev, pager, next, jumper" :total="total" @size-change="handleSizeChange"
                @current-change="handleCurrentChange" />
        </el-col>
        <el-col :span="4">
        </el-col>
    </el-row>


    <el-dialog v-model="xgxs" title="修改奖品" center width="550px">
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
        </el-form>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="xgxs = false; huoqushuju()">取消</el-button>
                <el-button type="primary" @click="qrxg(formRef)">
                    修改
                </el-button>
            </div>
        </template>
    </el-dialog>
    <el-image-viewer v-if="showImageView" :url-list="ImageViewUrl" @close="showImageView = false"></el-image-viewer>


    <el-dialog v-model="outerVisible" width="500" style="text-align: center;">
        <span style="display: block;margin-bottom: 10px;">请输入要兑换的数量</span>
        <el-input-number v-model="dh" :min="dhmin" :max="dhmax" />
        <el-dialog v-model="innerVisible" width="300">
            <span style="display: block;margin-bottom: 10px;">是否确认兑换</span>
            <el-button @click="outerVisible = false">取消</el-button>
            <el-button type="primary" @click="qrduihuan">
                确认
            </el-button>
        </el-dialog>
        <template #footer>
            <div class="dialog-footer">
                <el-button @click="outerVisible = false">取消</el-button>
                <el-button type="primary" @click="innerVisible = true">
                    兑换
                </el-button>
            </div>
        </template>
    </el-dialog>
</template>
<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { onMounted, ref, reactive } from 'vue';
import { countprizegt0, getprizeslistgt0, getprize, delprize, updateprize } from '@/apis/prize'


const total = ref(0)
const showdata = ref([{}])
const currentPage = ref(1)
const pageSize = ref(3)

const outerVisible = ref(false)
const innerVisible = ref(false)
const dh = ref(1)
const dhmin = ref(1)
const dhmax = ref(1)
const dhid = ref()
const role = localStorage.getItem('pms_role')

const ImageViewUrl = ref([])
const showImageView = ref(false)
const uploadRef = ref()
const xgxs = ref(false)
const formRef = ref(null)
const form = ref({})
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
    ImageViewUrl.value = form.value.picture.map(file => { return file.url })
    showImageView.value = true
}
const allowedFileTypes = [
    "image/png", // PNG images
    "image/jpeg", // JPG images
];
const handleChange = (uploadFile, uploadFiles) => {
    let fileMaxSize = 1024 * 1024 * 3;//3MB

    for (let key in uploadFiles) {
        if (uploadFiles[key].status != "success") {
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
}

const xg = (date) => {
    form.value = date
    var tpm = form.value.picture.split(" ")
    form.value.picture = []
    for (let i = 0; i < form.value.pictures.length; i++) {
        var ls = new Object();
        ls.name = tpm[i]
        ls.url = form.value.pictures[i]
        form.value.picture.push(ls)
    }
    xgxs.value = true
}

const qrxg = (formEl) => {

    formEl.validate(async (valid) => {
        if (!valid) return
        try {
            var formData = new FormData()
            formData.append("id", form.value.id)
            formData.append("name", form.value.name)
            formData.append("count", form.value.count)
            formData.append("price", form.value.price)
            formData.append("remark", form.value.remark)

            for (let key in form.value.picture) {
                if (form.value.picture[key].status == "success") {
                    formData.append("yiyou", form.value.picture[key].name)
                } else if (form.value.picture[key].status == "ready") {
                    formData.append("uploadfile", form.value.picture[key].raw)
                }
            }
            await updateprize(formData)
            ElMessage({
                message: '添加完成',
                type: 'success',
                showClose: true
            })
            huoqushuju()
        } catch (e) {
            if (e?.response?.data) {
                ElMessage({
                    message: e.response.data,
                    type: 'error',
                    showClose: true
                })
            }
        } finally {
            xgxs.value = false
            form.value = {}
        }
    })
}

const duihuan = (data) => {
    outerVisible.value = true
    dhmax.value = data.count
    dhid.value = data.id
}

const sc = (id) => {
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
            const res = await delprize(id)
            ElMessage({
                message: res.data,
                type: 'success',
                showClose: true
            })
            huoqushuju()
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

const qrduihuan = async () => {
    try {
        const res = await getprize(Object({
            prize_id: dhid.value,
            count: dh.value,
            user_id: parseInt(localStorage.getItem("pms_user_id")),
        }))
        innerVisible.value = false
        outerVisible.value = false
        if (res.data == "兑换成功") {
            ElMessage({
                message: '兑换成功',
                type: 'success',
                showClose: true
            })
        }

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
}

const handleSizeChange = (val) => {
    pageSize.value = val;
    getData(currentPage.value, val);
};

const handleCurrentChange = (val) => {
    currentPage.value = val;
    getData(val, pageSize.value);
};

const huoqushuju = async () => {
    try {
        const res = await countprizegt0()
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
}

onMounted(() => { huoqushuju() })

const getData = async (page, pageSize) => {
    try {
        const res = await getprizeslistgt0(Object({
            limit: pageSize,
            offset: (page - 1) * pageSize
        }))
        showdata.value = res.data
        for (let key in showdata.value) {
            showdata.value[key].pictures = showdata.value[key].picture.split(" ")
            for (let item in showdata.value[key].pictures) {
                showdata.value[key].pictures[item] = "http://localhost:8080/static/prize/" + showdata.value[key].pictures[item]
            }
        }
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


</script>
<style scoped>
.el-descriptions {
    margin-top: 20px;
}

.cell-item {
    display: flex;
    align-items: center;
}

.margin-top {
    margin-top: 10px;
}
</style>
