<template>
<div id="director">
    <ul>
        <li v-for="dir in directory" :key="dir">{{ dir }}</li>
    </ul>
</div>
</template>

<script>  

export default {
    data(){
    return {
            directory: ['Home', '>', CurrentPage],
            CurrentPage: []
        }
    },
    methods: {}
}
</script>

<style>
#director li{
    display: inline-block;
    text-align: center;
    font-family: Matcha;
}

#director a,p{
    margin-left: 10px;
    text-decoration: none;
    color: #833bb9 ;
    font-size: 1.5rem;
}
</style>