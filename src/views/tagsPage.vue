<template>
  <div id="tag" class="meal-images">
    <div>
      <RouterLink to="/BreakfastOptions">
        <img :src="breakfast" alt="Breakfast" @click="ItemTag.tag = 'Breakfast'">
      </RouterLink>
    </div>
    <div>
      <RouterLink to="/LunchOptions">
        <img :src="lunch" alt="Lunch">
      </RouterLink>
    </div>
    <div>
      <RouterLink to="/DinnerOptions">
        <img :src="dinner" alt="Dinner">
      </RouterLink>
    </div>
    <div>
      <RouterLink to="/DessertOptions">
        <img :src="dessert" alt="Dessert">
      </RouterLink>
    </div>
  </div>
</template>

<script setup>
import breakfast from '../img/breakfast.png'
import lunch from '../img/lunch.png'
import dinner from '../img/dinner.png'
import dessert from '../img/dessert.png'
import ItemTag from '.ItemTag.vue'
import { RouterLink } from 'vue-router'
</script>

<style>
#tag{
    display: grid;
    grid-template-columns: 1fr 1fr;
    margin-top: 5rem;
}

#tag div{
    margin: 10px;
    display: block;
    margin: auto;
}

#tag img{
    padding-top: 20px;
    width: 80%;
    display: block;
    margin: auto;
    border-radius: 15px;
}

#tag img:hover{
    width: 90%;
    transform: scale(1.1);
    transition: 0.5s;
}

</style>