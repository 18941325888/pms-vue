<template>
    <el-menu class="el-menu-demo" mode="horizontal" :ellipsis="false">
        <el-menu-item index="0">
            <router-link to="/">{{ family_name }}-{{ show_name }}</router-link>
        </el-menu-item>
        <div class="flex-grow" />
        <el-sub-menu index="1">
            <template #title>积分</template>
            <el-menu-item index="1-1" v-if="role == 'master'">
                <router-link to="/point/createpoint">添加积分</router-link>
            </el-menu-item>
            <el-menu-item index="1-2">
                <router-link to="/point/pointlist">积分记录</router-link>
            </el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="2">
            <template #title>奖品</template>
            <el-menu-item index="2-1" v-if="role == 'master'">
                <router-link to="/prize/createprize">添加奖品</router-link>
            </el-menu-item>
            <el-menu-item index="2-2">
                <router-link to="/prize/prizeslistgt0">奖品列表</router-link>
            </el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="3">
            <template #title>诗词</template>
            <el-menu-item index="3-1" v-if="role == 'master'">
                <router-link to="/shici/add">添加诗词</router-link>
            </el-menu-item>
            <el-menu-item index="3-2">
                <router-link to="/shici/moxie">默写诗词</router-link>
            </el-menu-item>
        </el-sub-menu>
        <el-sub-menu index="4">
            <template #title>悬赏</template>
            <el-menu-item index="4-1">
                <router-link to="" v-if="role == 'master'">添加悬赏</router-link>
            </el-menu-item>
        </el-sub-menu>
        <el-menu-item index="5">
            <router-link to="/lottery" v-if="role == 'master'">抽奖</router-link>
        </el-menu-item>
        <el-menu-item index="10">
            <div @click="toLogout()">
                <span>登出</span>
            </div>
        </el-menu-item>
    </el-menu>
</template>

<script setup>
import router from '@/router';

const family_name = localStorage.getItem("pms_family_name")
const show_name = localStorage.getItem("pms_name")
const role = localStorage.getItem('pms_role')
const toLogout = () => {
    localStorage.clear()
    router.push('/login')
}
</script>
<style>
.flex-grow {
    flex-grow: 1;
}
</style>