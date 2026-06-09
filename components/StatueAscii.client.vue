<template>
  <div ref="container" style="width: 100%; height: 100%; min-width: 280px; min-height: 280px; opacity: 0.3;" class="cursor-crosshair text-neutral-800 dark:text-neutral-100 flex items-center justify-center overflow-hidden"></div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import * as THREE from 'three';
import { AsciiEffect } from 'three/addons/effects/AsciiEffect.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const container = ref(null);
let scene, camera, renderer, effect, model, animationFrame;

onMounted(async () => {
  await nextTick();
  if (!container.value) return;

  const width = container.value.clientWidth || 300;
  const height = container.value.clientHeight || 300;

  // 1. Setup Scene
  scene = new THREE.Scene();
  
  // Set camera positioning
  camera = new THREE.PerspectiveCamera(70, width / height, 0.1, 1000);
  camera.position.z = 4;

  // Lights
  const light1 = new THREE.DirectionalLight(0xffffff, 1.5);
  light1.position.set(1, 1, 1).normalize();
  scene.add(light1);

  const light2 = new THREE.DirectionalLight(0xffffff, 0.5);
  light2.position.set(-1, -1, -1).normalize();
  scene.add(light2);

  scene.add(new THREE.AmbientLight(0x333333));

  // 2. Renderer (Set solid black background to map transparent background to spaces when inverted)
  renderer = new THREE.WebGLRenderer({ alpha: false, antialias: true });
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 1);

  // 3. ASCII Effect
  // Using invert: true matches solid black background -> space (' '), and lit areas -> dense characters
  effect = new AsciiEffect(renderer, ' .:-+*#%@', { invert: true, resolution: 0.15 });
  effect.setSize(width, height);
  effect.domElement.style.color = 'currentColor';
  effect.domElement.style.backgroundColor = 'transparent';
  effect.domElement.style.width = '100%';
  effect.domElement.style.height = '100%';
  container.value.appendChild(effect.domElement);

  // 4. Load GLTF Model
  const dracoLoader = new DRACOLoader();
  dracoLoader.setDecoderPath('/draco/');
  
  const loader = new GLTFLoader();
  loader.setDRACOLoader(dracoLoader);
  
  loader.load(
    '/models/statue.glb',
    (gltf) => {
      model = gltf.scene;
      
      // Force a bright white material so it catches the light for ASCII effect
      const defaultMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff, flatShading: true });
      model.traverse((child) => {
        if (child.isMesh) {
          child.material = defaultMaterial;
        }
      });
      
      // Center and scale the model to fit in the view
      const box = new THREE.Box3().setFromObject(model);
      const center = box.getCenter(new THREE.Vector3());
      const size = box.getSize(new THREE.Vector3());
      
      const maxDim = Math.max(size.x, size.y, size.z);
      const scale = 4.5 / maxDim; // Reduced to prevent clipping inside the div
      model.scale.set(scale, scale, scale);
      
      model.position.x = -center.x * scale;
      model.position.y = -center.y * scale;
      model.position.z = -center.z * scale;

      scene.add(model);
    },
    undefined,
    (error) => {
      console.error('Error loading statue model:', error);
    }
  );
  
  animate();

  // 5. Interaction & Resize
  window.addEventListener('resize', onWindowResize);
});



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
    model.rotation.y += 0.01;
  }
  effect.render(scene, camera);
};

onUnmounted(() => {
  cancelAnimationFrame(animationFrame);
  window.removeEventListener('resize', onWindowResize);
});
</script>

<style scoped>
/* Ensure the ASCII characters are readable */
:deep(table) {
  font-family: monospace;
  line-height: 1;
  background-color: transparent !important;
  color: currentColor !important;
}
:deep(td) {
  font-family: monospace;
  line-height: 1;
  background-color: transparent !important;
  color: currentColor !important;
}
</style>