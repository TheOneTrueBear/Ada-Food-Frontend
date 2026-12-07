<template> 
    <LoginForm />
    
</template>

<script setup>
import { ref } from 'vue'
import LoginForm from '../components/LoginForm.vue'

const user = ref({
    username : '',
    password : ''
})
</script>