

<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';

const { continents } = useP5((p: p5) => {

  let saludo = "buenas noches";
  let locV = 100;
  let colorfundi: p5.Color;

  p.setup = () => {
    p.createCanvas(800, 600);
    p.textSize(52);
    p.textFont('Courier New');
    colorfundi = p.color(25, 30, 60);
  };

  p.draw = () => {
    p.background(colorfundi);

    locV += 1.5;

    if (locV > 600) {
      locV = -100;
    }

    if (p.mouseX > 70 && p.mouseX < 170 && p.mouseY > 100 && p.mouseY < 200) {
      saludo = "buenos dias";
      colorfundi = p.color(100, 185, 240);
    } else if (p.mouseX > 520 && p.mouseX < 620 && p.mouseY > 250 && p.mouseY < 350) {
      saludo = "buenas tardes";
      colorfundi = p.color(230, 150, 90);
    } else {
      saludo = "buenas noches";
      colorfundi = p.color(25, 30, 60);
    }

    p.noStroke();

    // Cuadrado gris (ÚNICO elemento que se mueve)
    p.fill(220, 230, 255);
    p.rect(70, locV, 100, 100);

    // Cuadrado amarillo (FIJO)
    p.fill(255, 220, 60);
    p.rect(520, 250, 100, 100);

    // Texto (FIJO)
    p.fill(225);
    p.text(saludo, 300, 500);
  };

  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;
  }

});

onMounted(() => {
  if (continents.value) {
    continents.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)';
  }
});
</script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continents"></div>
  </div>
</template>

<style scoped>
</style>
