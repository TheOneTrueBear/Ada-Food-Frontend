<template>
<div id="tag" class="meal-images">
    <div>
      <RouterLink to="/tagsPage">
        <img :src="image" :alt="alt">
      </RouterLink>
    </div>
</div>
</template>

<script setup>
import { ref } from 'vue'
const image = ref('')
const alt = ref('')
import { RouterLink } from 'vue-router'
</script>