<template>
  <div class="relative min-h-screen bg-white text-gray-900 overflow-hidden">
    <!-- Mesh Gradient Background -->
    <div class="fixed inset-0 z-0 overflow-hidden">
      <div class="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] rounded-full bg-purple-300 mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div class="absolute top-[20%] -right-[10%] w-[500px] h-[500px] rounded-full bg-yellow-300 mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>
      <div class="absolute -bottom-[10%] left-[20%] w-[500px] h-[500px] rounded-full bg-pink-300 mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000"></div>
    </div>

    <!-- Content (Bento Grid) -->
    <main class="relative z-10 container mx-auto px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Hero Card -->
        <div class="md:col-span-2 p-8 bg-white/30 backdrop-blur-lg rounded-3xl border border-white/50 shadow-xl">
          <h1 class="text-5xl font-bold mb-4">Hey, I'm a Developer.</h1>
          <p class="text-lg">Building things that solve problems, one line of code at a time.</p>
        </div>

        <!-- Tech Stack Card -->
        <div class="p-8 bg-white/30 backdrop-blur-lg rounded-3xl border border-white/50 shadow-xl">
          <h2 class="text-xl font-bold mb-4">Tech I use</h2>
          <ul class="space-y-2">
            <li>Vue / Nuxt</li>
            <li>Tailwind CSS</li>
            <li>Post Malone Fan</li>
          </ul>
        </div>
      </div>
    </main>
  </div>
</template>

<style>
@keyframes blob {
  0%, 100% { transform: translate(0px, 0px) scale(1); }
  33% { transform: translate(30px, -50px) scale(1.1); }
  66% { transform: translate(-20px, 20px) scale(0.9); }
}
.animate-blob { animation: blob 7s infinite; }
.animation-delay-2000 { animation-delay: 2s; }
.animation-delay-4000 { animation-delay: 4s; }
</style>