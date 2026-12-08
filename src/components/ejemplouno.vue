
<script setup lang="ts">
import { onMounted } from 'vue';
import { useP5 } from '../composables/useP5';
import p5 from "p5"



const { continents } = useP5((p:p5) => {
    let positionX = 0;
    let incrementum: number ;

    p.setup = () => {
        positionX = 0;
        incrementum = 6;
        p.createCanvas(840, 680);
    };

    p.draw = () => {
        p.background(255);
        p.fill(200,0,0);
        p.noStroke();
        p.circle(positionX,240,150)
        incrementum += 0.05;
        positionX += incrementum;
        if (positionX > p.width) {
            positionX = 0;
            incrementum = 6;
        }

        p.mousePressed = () => {
            incrementum = 0;





    };
    };
});
 onMounted(() => {
    if (continents.value) {
    continents.value.style.boxShadow = "2px 2px 10px rgba(0, 0, 0, 0.15)";
     }

})
   

</script>

<template>
    <div class="flex justify-center mt-6">
        <div ref="continents" class="w-fit"></div>
    </div>

</template>



<style scoped>

</style>