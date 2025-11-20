<template>
  <div class="relative min-h-[600px]">
    <div
      class="md:flex md:flex-row-reverse md:justify-center mx-auto md:min-h-[600px]"
    >
      <div class="flex flex-col md:items-stretch md:overflow-hidden">
        <NuxtImg
          src="/hero.png"
          alt="Nuxt Commerce Hero"
          height="600"
          fetch-priority="high"
          preload
          width="800"
          class="h-full object-cover object-left"
        />
      </div>
      <div
        class="md:flex md:flex-col md:justify-center md:items-start md:basis-2/4 text-left relative z-10 px-4 md:px-8"
      >
        <h1 class="text-6xl md:leading-[67.5px] font-bold mt-2 mb-4 text-white drop-shadow-lg">
          Marketplace de 
          <span class="bg-gradient-to-r from-blue-400 via-purple-400 to-emerald-400 bg-clip-text text-transparent">
            Servicios
          </span>
        </h1>
        <p class="text-white/90 text-lg mb-6 leading-relaxed">
          Conecta con empresas especializadas para impulsar tu proyecto: desarrollo, diseño, marketing y más.
        </p>
        <div class="flex flex-row gap-4 mt-6">
          <UButton
            color="primary"
            size="xl"
            to="/services"
            class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Buscar servicios
          </UButton>

          <UButton
            color="primary"
            variant="outline"
            size="xl"
            to="/providers/register"
            class="border-2 border-blue-400/50 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400 font-semibold transition-all duration-300"
          >
            Ofrecer servicios
          </UButton>
        </div>
      </div>
    </div>
  </div>
</template>
