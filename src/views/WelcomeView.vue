<template>
    <el-row>
        <el-col :span="4">
        </el-col>
        <el-col :span="16">
            <LotteryView></LotteryView>
        </el-col>
        <el-col :span="4">
        </el-col>
    </el-row>

</template>

<script setup>
import LotteryView from '@/components/LotteryView.vue'
</script>