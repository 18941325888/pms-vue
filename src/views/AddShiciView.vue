<template>
    <h1 style="text-align: center;">添加诗词</h1>
    <el-row>
        <el-col :span="4">
        </el-col>
        <el-col :span="16">
            <el-form ref="formRef" :model="shici" label-width="auto">
                <div v-for="(sc, index) in shici.sc" :key="sc.key">
                    <el-form-item :prop="'sc.' + index + '.name'" label="诗词名称" :rules="{
                        required: true,
                        message: '请输入诗词名称',
                        trigger: 'blur',
                    }">
                        <el-input v-model="sc.name" type="text" v-model.trim="sc.name" />
                    </el-form-item>
                    <el-form-item label="朝代" :prop="'sc.' + index + '.time'" :rules="{
                        required: true,
                        message: '请输入诗词朝代',
                        trigger: 'blur',
                    }">
                        <el-select v-model="sc.time" filterable allow-create default-first-option>
                            <el-option v-for="item in options" :key="item" :label="item" :value="item" />
                        </el-select>
                    </el-form-item>
                    <el-form-item label="作者" :prop="'sc.' + index + '.author'" :rules="{
                        required: true,
                        message: '请输入诗词作者',
                        trigger: 'blur',
                    }">
                        <el-input v-model="sc.author" type="text" v-model.trim="sc.author" />
                    </el-form-item>
                    <el-form-item label="诗词内容" :prop="'sc.' + index + '.content'" :rules="{
                        required: true,
                        message: '请输入诗词内容',
                        trigger: 'blur',
                    }">
                        <el-input v-model="sc.content" type="textarea" rows="5" v-model.trim="sc.content" />
                    </el-form-item>
                    <div style="display:flex; justify-content:flex-end;">
                        <el-form-item>
                            <el-button class="mt-2" @click.prevent="remove(sc)">删除</el-button>
                        </el-form-item>
                    </div>
                </div>
            </el-form>
            <div style="text-align: center; margin-top: 100px;">
                <el-button type="primary" @click="submitForm(formRef)">添加</el-button>
                <el-button @click="add()">再加一首</el-button>
                <el-button @click="resetForm(formRef)">重置</el-button>
            </div>
        </el-col>
        <el-col :span="4">
        </el-col>
    </el-row>

</template>
<script setup>
import { ref, reactive } from "vue";
import { addshici } from '@/apis/shici'
import { ElMessage } from 'element-plus'

const formRef = ref(null);
const shici = reactive({
    sc: [
        {
            key: 1,
            name: "",
            time: "",
            author: "",
            content: "",
        },
    ]
});
const options = ['唐', '宋', '元', '明', '清']

const remove = (item) => {
    const index = shici.sc.indexOf(item);
    if (index !== -1) {
        shici.sc.splice(index, 1);
    }
};

const add = () => {
    const rw = {
        key: Date.now(),
        name: "",
        time: "",
        author: "",
        content: "",
    };
    shici.sc.push(rw);
};

const submitForm = (formEl) => {
    formEl.validate(async (valid) => {
        if (valid) {
            try {
                const res = await addshici(Object(shici.sc))
                if (res.data == shici.sc.length) {
                    ElMessage({
                        message: '添加完成',
                        type: 'success',
                        showClose: true
                    })
                } else {
                    ElMessage({
                        message: "发生错误",
                        type: 'error',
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
            } finally {
                formEl.resetFields()
            }
        } else {
            return false;
        }
    });
};

const resetForm = (formEl) => {
    if (!formEl) return
    formEl.resetFields()
};
</script>