<template>
    <h1 style="text-align: center;margin-top: 50px;"> 余额：{{ balance }}</h1>
    <div class="container">
        <div class="prize-list" ref="prizeWrap" :style="bgColor">
            <div class="prize-item" v-for="(item, index) in state.prizeList" :style="prizeStyle(index)" :key="index">
                <p>{{ item }}</p>
            </div>
        </div>
        <div class="btn" @click="start"></div>
    </div>
</template>
<script setup>
import { ref, computed, onMounted, } from 'vue';
import { lottery, listlotteryname } from '@/apis/lottery'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getuserwithid } from '@/apis/users'


const state = ref({
    prizeList: {}, // 后台配置的奖品数据
    isRunning: false, // 是否正在抽奖
    baseRunAngle: 360 * 5, // 总共转动角度 至少5圈
    prizeId: 0, // 中奖id
    prizeName: "", //中奖名称
})
const prizeWrap = ref(null)
const balance = ref()


// 平均每个奖品角度
const rotateAngle = computed(() => {
    const _degree = 360 / state.value.prizeList.length
    return _degree
})
// // 要执行总角度数
const totalRunAngle = computed(() => {
    return state.value.baseRunAngle + 360 - state.value.prizeId * rotateAngle.value - rotateAngle.value / 2
})
// 计算绘制转盘背景
const bgColor = computed(() => {
    const _len = state.value.prizeList.length
    const colorList = ['#5352b3', '#363589', '#013589']
    let colorVal = ''
    for (let i = 0; i < _len; i++) {
        colorVal += `${colorList[i % 3]} ${rotateAngle.value * i}deg ${rotateAngle.value * (i + 1)}deg,`
    }
    return `
            background: conic-gradient(${colorVal.slice(0, -1)});
          `
})
// 每个奖品布局
const prizeStyle = computed(() => {
    const _degree = rotateAngle.value
    return (i) => {
        return `
              width: ${2 * 270 * Math.sin(_degree / 2 * Math.PI / 180)}px;
              height: 270px;
              transform: rotate(${_degree * i + _degree / 2}deg);
              transform-origin: 50% 100%;
            `
    }
})
//获取账号余额
const getbalance = async () => {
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
}

onMounted(async () => {
    try {
        const res = await listlotteryname()
        state.value.prizeList = res.data
    } catch (e) {
        if (e?.response?.data) {
            ElMessage({
                message: e.response.data,
                type: 'error',
                showClose: true
            })
        }
    }
    getbalance()
    prizeWrap.value.style = `${bgColor.value} transform: rotate(-${rotateAngle.value / 2}deg)`
})

const start = async () => {
    if (!state.value.isRunning) {
        state.value.isRunning = true
        try {
            const res = await lottery()
            state.value.prizeName = res.data
        } catch (e) {
            if (e?.response?.data) {
                ElMessage({
                    message: e.response.data,
                    type: 'error',
                    showClose: true
                })
                state.value.isRunning = false
                return
            }
        }

        for (let i = 0; i < state.value.prizeList.length; i++) {
            if (state.value.prizeName == state.value.prizeList[i]) {
                state.value.prizeId = i
                break
            }
        }

        startRun()
    }
}
const startRun = () => {
    // 设置动效
    prizeWrap.value.style = `
            ${bgColor.value}
            transform: rotate(${totalRunAngle.value}deg);
            transition: all 4s ease;
          `
    setTimeout(() => {
        ElMessageBox.alert(state.value.prizeName, '抽奖结果', {
            confirmButtonText: '确认',
            type: 'success',
            center: true,
            callback: () => {
                stopRun()
                getbalance()
            },
        })
    }, 4200)
}

const stopRun = () => {
    state.value.isRunning = false
    prizeWrap.value.style = `
            ${bgColor.value}
            transform: rotate(${totalRunAngle.value - state.value.baseRunAngle}deg);
          `
}

</script>
<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

[v-cloak] {
    display: none;
}

.container {
    width: 540px;
    height: 540px;
    margin: 100px auto;
    position: relative;
}

.prize-list {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    border: 10px solid #98d3fc;
    overflow: hidden;
}

.prize-item {
    position: absolute;
    left: 0;
    right: 0;
    top: -10px;
    margin: auto;
}

.prize-item p {
    width: 30%;
    height: 20%;
    margin: 90px auto 10px;
    display: block;
    color: #fff;
    font-size: 20px;
    text-align: center;
    line-height: 20px;
}

.btn {
    width: 160px;
    height: 160px;
    background: url("@/assets/btn_lottery.png") no-repeat center / 100% 100%;
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    bottom: 0;
    margin: auto;
    cursor: pointer;
}

.btn::before {
    content: "";
    width: 41px;
    height: 39px;
    background: url("@/assets/icon_point.png") no-repeat center / 100% 100%;
    position: absolute;
    left: 0;
    right: 0;
    top: -33px;
    margin: auto;
}
</style>