<template>
  <div ref="container" class="w-full h-full cursor-crosshair text-neutral-800 dark:text-neutral-100 flex items-center justify-center overflow-hidden"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { AsciiEffect } from 'three/examples/jsm/effects/AsciiEffect';

const container = ref(null);
let scene, camera, renderer, effect, model, animationFrame;

onMounted(() => {
  if (!container.value) return;

  const width = container.value.clientWidth || 400;
  const height = container.value.clientHeight || 400;

  // 1. Setup Scene
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  camera.position.z = 3;

  const light = new THREE.DirectionalLight(0xffffff, 1.2);
  light.position.set(1, 1, 1);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0x505050));

  // 2. Renderer
  renderer = new THREE.WebGLRenderer({ alpha: true });
  renderer.setSize(width, height);

  // 3. ASCII Effect
  effect = new AsciiEffect(renderer, ' .:-+*#%@', { invert: true, resolution: 0.15 });
  effect.setSize(width, height);
  effect.domElement.style.color = 'currentColor';
  effect.domElement.style.backgroundColor = 'transparent';
  container.value.appendChild(effect.domElement);

  // 4. Load Model
  const loader = new GLTFLoader();
  loader.load('/models/statue.glb', (gltf) => {
    model = gltf.scene;
    model.scale.set(0.5, 0.5, 0.5); // Revert to original working scale
    scene.add(model);
    animate();
  });

  // 5. Interaction & Resize
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('resize', onWindowResize);
});

const onMouseMove = (event) => {
  if (!model) return;
  const mouseX = (event.clientX / window.innerWidth) * 2 - 1;
  const mouseY = (event.clientY / window.innerHeight) * 2 - 1;
  model.rotation.y = mouseX * 0.8;
  model.rotation.x = mouseY * 0.5;
};

const onWindowResize = () => {
  if (!container.value || !renderer || !effect || !camera) return;
  const width = container.value.clientWidth;
  const height = container.value.clientHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height);
  effect.setSize(width, height);
};

const animate = () => {
  animationFrame = requestAnimationFrame(animate);
  if (model) {
    model.rotation.y += 0.003; // Default slow spin
  }
  effect.render(scene, camera);
};

onUnmounted(() => {
  cancelAnimationFrame(animationFrame);
  window.removeEventListener('mousemove', onMouseMove);
  window.removeEventListener('resize', onWindowResize);
});
</script>

<style scoped>
/* Ensure the ASCII characters are readable */
:deep(pre) {
  font-family: monospace;
  line-height: 1;
  background-color: transparent !important;
  color: currentColor !important;
}
</style>