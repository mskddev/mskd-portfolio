<template>
  <div ref="container" class="w-full h-[500px] cursor-crosshair"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { AsciiEffect } from 'three/examples/jsm/effects/AsciiEffect';

const container = ref(null);
let scene, camera, renderer, effect, model, animationFrame;

onMounted(() => {
  // 1. Setup Scene
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.z = 3;

  const light = new THREE.DirectionalLight(0xffffff, 1);
  light.position.set(1, 1, 1);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x404040));

  // 2. Renderer
  renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setSize(500, 500);

  // 3. ASCII Effect
  effect = new AsciiEffect(renderer, ' .:-+*#%@', { invert: true, resolution: 0.15 });
  effect.setSize(500, 500);
  effect.domElement.style.color = 'white';
  container.value.appendChild(effect.domElement);

  // 4. Load Model
  const loader = new GLTFLoader();
  loader.load('/models/statue.glb', (gltf) => {
    model = gltf.scene;
    model.scale.set(0.5, 0.5, 0.5); // Adjust based on your model size
    scene.add(model);
    animate();
  });

  // 5. Interaction
  window.addEventListener('mousemove', onMouseMove);
});

const onMouseMove = (event) => {
  if (!model) return;
  const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  const mouseY = (event.clientY / window.innerHeight) * 2 - 1;
  model.rotation.y = mouseX * 0.5;
  model.rotation.x = mouseY * 0.5;
};

const animate = () => {
  animationFrame = requestAnimationFrame(animate);
  if (model) {
    model.rotation.y += 0.005; // Default slow spin
  }
  effect.render(scene, camera);
};

onUnmounted(() => {
  cancelAnimationFrame(animationFrame);
  window.removeEventListener('mousemove', onMouseMove);
});
</script>

<style scoped>
/* Ensure the ASCII characters are readable */
:deep(pre) {
  font-family: monospace;
  line-height: 1;
}
</style>