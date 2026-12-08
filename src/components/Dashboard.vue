<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router';
import { links } from '../router';



</script>

<template>
    <nav class="bg-white border border-b border-gray-200 fixed z-30 w-full">
        <div class="px-5 py-2"></div>

       
        <div class="flex justify-between items-center">
            <span class="text-xl font-bold flex items-center">
                P5js-Vue
            </span>
        <div class="flex items-center justify-center bg-blue-500 h-10 w-10 rounded-full text-white">
            RA

        </div>
    </div>
     
    </nav>
    <aside class="fixed hidden lg:flex flex-col h-full w-56 top-0 left-0 pt-14 shrink-0 bg-gray-300">
        <div class="flex flex-1 flex-col min-h-0 border border-gray-200 bg-white pt-5 pb-4 overflow-y-auto">
        <ul class="space-y-2 pl-4 pb-2">
            <li v-for="item in links" :key="item.path">
                <RouterLink 
                :to="item.path"
                active-class="font-semibold text-blue-500">
                {{ item.name }}
                </RouterLink>
            </li>
        </ul>
        </div>
    </aside>
    <div class="bg-gray-200 w-full pt-14 min-h-[calc(100vh-50px)] lg:w-[calc(100%-14rem)] relative overflow-y-auto lg:ml-56">
        
        <RouterView />
    </div>

</template>



<style scoped>

</style>