<script setup>
import { ref } from 'vue';

const allRecipes = ref([]) 
const recipes = ref([])
const name = ref('')
const tagApi = ref('/Recipe?tag=Breakfast')


onMounted();{
    GetRecipes()
}

async function GetRecipes(){
                try{
                    const response = await api.get(tagApi, {
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    allRecipes.value = response.data
                    recipes.value = allRecipes.value
                }
                catch (ex){
                    alert(ex.message)
                }
            }
</script>

<template>
    <div id="searchbar">
        <form>
            <input type="text" id="search" name="search" :name>
            <label for="search">
            </label>

            <button type="submit" @click.prevent="SortByTitle()">Search</button>
        </form>

    </div>

    <div id="breakfast">
        <div class="items-grid">
            <div v-if="recipes > 0" class="item" v-for="recipe in recipes">
                <div>
                    <img :src="itemPicture">
                </div>
                <div>
                    <h3>{{recipe.name}}</h3>
                </div>
            </div>
            <div v-else class="item" v-for="recipe in allRecipes">
                <div>
                    <img :src="itemPicture">
                </div>
                <div>
                    <h3>{{recipe.name}}</h3>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import itemPicture from '../img/pancake.png'
import api from '../services/api'
</script>

<script>
    export default{
        methods:{
            filterByName(name){
                this.recipes = this.allRecipes.filter(r => r.name.includes(name))
                console.table(this.recipes)
            },
            SortByTitle(){
                console.log(this.name)
                this.recipes = this.allRecipes.filter(recipe => recipe.name.includes(this.name))
            }

        },
        
    }
</script>