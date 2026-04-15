<template>
    <div>
        <header><page-header></page-header></header>
        <main>
            <router-view></router-view>
        </main>
    </div>
</template>

<script setup>
import PageHeader from './components/PageHeader.vue'
</script>