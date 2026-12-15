
<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted, ref } from 'vue';

const colorElegido = ref<string>('#ff0000');
const stilingElegido = ref<number>(6);
const purgare = ref<boolean>(false);

const { continents } = useP5((p: p5) => {

  p.setup = () => {
    p.createCanvas(800, 600)
    p.background(255)
  }

  p.draw = () => {
    if (purgare.value) {
      p.background(255)
      purgare.value = false
    }

  }


  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

  }

  p.mouseDragged = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    p.stroke(colorElegido.value)
    p.strokeWeight(stilingElegido.value)
    p.line(p.pmouseX, p.pmouseY, p.mouseX, p.mouseY)

  } 

});

onMounted(() => {
  if (continents.value) {
    continents.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
  }
})

</script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continents"></div>
  </div>
  <div class="flex justify-center mt-8 gap-6">
    <div class="flex items-center gap-2">
        <label class="text-sm font-medium">color:</label>
        <input type="color" v-model="colorElegido" class="w-10 h-10 cursor-pointer rounded border" />
    </div>
    <div class="flex items-center gap-2">
        <label class="text-sm font-medium">grosor:</label>
        <input type="number" v-model="stilingElegido" value="6" min="20" max="50" class="w-20 rounded border px-2 py-1 text-center" />

    </div>
        <button class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors cursor-pointer" @click="purgare = true">
            limpiar
        </button>
  </div>
 

</template>


<style scoped>

</style>