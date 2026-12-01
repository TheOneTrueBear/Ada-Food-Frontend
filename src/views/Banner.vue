<script setup>
import banner from '../img/Food-Banner.png'
</script>

<template>
  <div id="banner">
    <RouterLink to="/">
      <img :src="banner" alt="Food banner" class="banner">
    </RouterLink>
  </div>
</template>

<style>
#banner .banner{
    display: block;
    margin: auto;
    max-width: 1100px;
    width: 80%;
    border-radius: 15px;
    margin-top: 0px;
}
</style>