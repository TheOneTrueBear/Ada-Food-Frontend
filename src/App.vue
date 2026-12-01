<script setup>
import Banner from './components/Banner.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <Banner />
  <RouterView />
</template>

<style>
@font-face{
    font-family: Matcha;
    src: url('/Matcha Mint.ttf');
}

body{
    background-color: #ffe2e2;
}
</style>
