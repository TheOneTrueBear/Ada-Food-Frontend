<template>
  <TagItemImage :image="breakfast" @click="ItemTag.tag = 'Breakfast'"/>
  <TagItemImage :image="lunch" @click="ItemTag.tag = 'Lunch'"/>
  <TagItemImage :image="dinner" @click="ItemTag.tag = 'Dinner'"/>
  <TagItemImage :image="dessert" @click="ItemTag.tag = 'Dessert'"/>
</template>

<script setup>
import breakfast from '../img/breakfast.png'
import lunch from '../img/lunch.png'
import dinner from '../img/dinner.png'
import dessert from '../img/dessert.png'
import ItemTag from './ItemTag.vue'
import TagItemImage from '../components/TagItemImage.vue'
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