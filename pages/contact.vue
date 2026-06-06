<template>
  <div class="relative min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white overflow-hidden">
    <!-- Content -->
    <main class="relative z-10 container mx-auto px-6 py-12 flex items-center justify-center min-h-screen">
      <div class="max-w-2xl w-full">
        <div class="p-8 md:p-12 bg-white/30 dark:bg-black/20 backdrop-blur-lg rounded-3xl border border-white/50 dark:border-white/10 shadow-xl">
          <h1 class="text-4xl md:text-5xl font-bold mb-6">Get in Touch</h1>
          <p class="text-lg mb-8 text-gray-700 dark:text-gray-300">
            Have a project in mind or just want to chat? Feel free to reach out!
          </p>
          
          <div class="space-y-6">
            <!-- Email -->
            <a 
              href="mailto:hello@example.com" 
              class="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/20 dark:hover:bg-white/5 transition-all group"
            >
              <div class="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon name="ic:round-email" class="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <div class="font-semibold">Email</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">hello@example.com</div>
              </div>
            </a>

            <!-- GitHub -->
            <a 
              href="https://github.com/yourusername" 
              target="_blank"
              class="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/20 dark:hover:bg-white/5 transition-all group"
            >
              <div class="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon name="ic:baseline-code" class="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <div class="font-semibold">GitHub</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">@yourusername</div>
              </div>
            </a>

            <!-- Twitter/X -->
            <a 
              href="https://twitter.com/yourusername" 
              target="_blank"
              class="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/20 dark:hover:bg-white/5 transition-all group"
            >
              <div class="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon name="ic:round-alternate-email" class="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <div class="font-semibold">Twitter</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">@yourusername</div>
              </div>
            </a>

            <!-- LinkedIn -->
            <a 
              href="https://linkedin.com/in/yourusername" 
              target="_blank"
              class="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/20 dark:hover:bg-white/5 transition-all group"
            >
              <div class="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Icon name="ic:round-business" class="w-6 h-6 text-purple-500" />
              </div>
              <div>
                <div class="font-semibold">LinkedIn</div>
                <div class="text-sm text-gray-600 dark:text-gray-400">Your Name</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>
