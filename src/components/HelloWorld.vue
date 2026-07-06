<script setup lang="ts">
import { ref } from 'vue'
import viteLogo from '../assets/vite.svg'
import heroImg from '../assets/hero.png'
import vueLogo from '../assets/vue.svg'

const count = ref(0)
</script>

<template>
  <section id="center" class="flex flex-col gap-25px justify-center items-center grow max-lg:(p-32px-20px-24px gap-18px)">
    <div class="hero relative">
      <img :src="heroImg" class="hero-base w-170px relative z-0 mx-auto" width="170" height="179" alt="" />
      <img :src="vueLogo" class="hero-framework absolute z-1" alt="Vue logo" />
      <img :src="viteLogo" class="hero-vite absolute z-0" alt="Vite logo" />
    </div>
    <div>
      <h1 class="font-500 text-[var(--text-h)] text-56px tracking--1.68px m-32px-0 max-lg:(text-36px m-20px-0)">Get started</h1>
      <p class="m-0">Edit <code class="font-[var(--mono)] inline-flex rounded-4px text-[var(--text-h)] text-15px leading-135% p-4px-8px bg-[var(--code-bg)]">src/App.vue</code> and save to test <code class="font-[var(--mono)] inline-flex rounded-4px text-[var(--text-h)] text-15px leading-135% p-4px-8px bg-[var(--code-bg)]">HMR</code></p>
    </div>
    <button
      type="button"
      class="counter font-[var(--mono)] inline-flex rounded-5px text-16px p-5px-10px text-[var(--accent)] bg-[var(--accent-bg)] border-2px border-transparent transition-border-color-300 mb-24px hover:border-[var(--accent-border)] focus-visible:(outline-2px-solid-[var(--accent)] outline-offset-2px)"
      @click="count++"
    >
      Count is {{ count }}
    </button>
  </section>

  <div class="ticks relative w-full before:(content-empty absolute -top-4.5px left-0 border-5px-solid-transparent border-l-[var(--border)]) after:(content-empty absolute -top-4.5px right-0 border-5px-solid-transparent border-r-[var(--border)])"></div>

  <section id="next-steps" class="flex border-t-1px-solid-[var(--border)] text-left max-lg:(flex-col text-center)">
    <div id="docs" class="flex-1 p-32px border-r-1px-solid-[var(--border)] max-lg:(p-24px-20px border-r-none border-b-1px-solid-[var(--border)])">
      <svg class="icon mb-16px w-22px h-22px" role="presentation" aria-hidden="true">
        <use href="/icons.svg#documentation-icon"></use>
      </svg>
      <h2 class="font-500 text-[var(--text-h)] text-24px leading-118% tracking--0.24px m-0-0-8px max-lg:text-20px">Documentation</h2>
      <p class="m-0">Your questions, answered</p>
      <ul class="list-none p-0 flex gap-8px m-32px-0-0 max-lg:(m-top-20px flex-wrap justify-center)">
        <li class="max-lg:(flex-1-basis-calc(50%-8px))">
          <a
            href="https://vite.dev/"
            target="_blank"
            class="text-[var(--text-h)] text-16px rounded-6px bg-[var(--social-bg)] flex p-6px-12px items-center gap-8px no-underline transition-box-shadow-300 hover:shadow-[var(--shadow)] max-lg:(w-full justify-center box-border)"
          >
            <img class="logo h-18px" :src="viteLogo" alt="" />
            Explore Vite
          </a>
        </li>
        <li class="max-lg:(flex-1-basis-calc(50%-8px))">
          <a
            href="https://vuejs.org/"
            target="_blank"
            class="text-[var(--text-h)] text-16px rounded-6px bg-[var(--social-bg)] flex p-6px-12px items-center gap-8px no-underline transition-box-shadow-300 hover:shadow-[var(--shadow)] max-lg:(w-full justify-center box-border)"
          >
            <svg class="button-icon w-18px h-18px" role="presentation" aria-hidden="true">
              <use href="/icons.svg#github-icon"></use>
            </svg>
            Learn more
          </a>
        </li>
      </ul>
    </div>
    <div id="social" class="flex-1 p-32px max-lg:p-24px-20px">
      <svg class="icon mb-16px w-22px h-22px" role="presentation" aria-hidden="true">
        <use href="/icons.svg#social-icon"></use>
      </svg>
      <h2 class="font-500 text-[var(--text-h)] text-24px leading-118% tracking--0.24px m-0-0-8px max-lg:text-20px">Connect with us</h2>
      <p class="m-0">Join the Vite community</p>
      <ul class="list-none p-0 flex gap-8px m-32px-0-0 max-lg:(m-top-20px flex-wrap justify-center)">
        <li class="max-lg:(flex-1-basis-calc(50%-8px))">
          <a
            href="https://github.com/vitejs/vite"
            target="_blank"
            class="text-[var(--text-h)] text-16px rounded-6px bg-[var(--social-bg)] flex p-6px-12px items-center gap-8px no-underline transition-box-shadow-300 hover:shadow-[var(--shadow)] max-lg:(w-full justify-center box-border)"
          >
            <svg class="button-icon w-18px h-18px" role="presentation" aria-hidden="true">
              <use href="/icons.svg#github-icon"></use>
            </svg>
            GitHub
          </a>
        </li>
        <li class="max-lg:(flex-1-basis-calc(50%-8px))">
          <a
            href="https://chat.vite.dev/"
            target="_blank"
            class="text-[var(--text-h)] text-16px rounded-6px bg-[var(--social-bg)] flex p-6px-12px items-center gap-8px no-underline transition-box-shadow-300 hover:shadow-[var(--shadow)] max-lg:(w-full justify-center box-border)"
          >
            <svg class="button-icon w-18px h-18px" role="presentation" aria-hidden="true">
              <use href="/icons.svg#discord-icon"></use>
            </svg>
            Discord
          </a>
        </li>
        <li class="max-lg:(flex-1-basis-calc(50%-8px))">
          <a
            href="https://x.com/vite_js"
            target="_blank"
            class="text-[var(--text-h)] text-16px rounded-6px bg-[var(--social-bg)] flex p-6px-12px items-center gap-8px no-underline transition-box-shadow-300 hover:shadow-[var(--shadow)] max-lg:(w-full justify-center box-border)"
          >
            <svg class="button-icon w-18px h-18px" role="presentation" aria-hidden="true">
              <use href="/icons.svg#x-icon"></use>
            </svg>
            X.com
          </a>
        </li>
        <li class="max-lg:(flex-1-basis-calc(50%-8px))">
          <a
            href="https://bsky.app/profile/vite.dev"
            target="_blank"
            class="text-[var(--text-h)] text-16px rounded-6px bg-[var(--social-bg)] flex p-6px-12px items-center gap-8px no-underline transition-box-shadow-300 hover:shadow-[var(--shadow)] max-lg:(w-full justify-center box-border)"
          >
            <svg class="button-icon w-18px h-18px" role="presentation" aria-hidden="true">
              <use href="/icons.svg#bluesky-icon"></use>
            </svg>
            Bluesky
          </a>
        </li>
      </ul>
    </div>
  </section>

  <div class="ticks relative w-full before:(content-empty absolute -top-4.5px left-0 border-5px-solid-transparent border-l-[var(--border)]) after:(content-empty absolute -top-4.5px right-0 border-5px-solid-transparent border-r-[var(--border)])"></div>
  <section id="spacer" class="h-88px border-t-1px-solid-[var(--border)] max-lg:h-48px"></section>
</template>

<style scoped>
h1, h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

#social .button-icon {
  filter: invert(1) brightness(2);
}

.hero-framework {
  inset-inline: 0;
  margin: 0 auto;
  top: 34px;
  height: 28px;
  transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg) scale(1.4);
}

.hero-vite {
  inset-inline: 0;
  margin: 0 auto;
  top: 107px;
  height: 26px;
  width: auto;
  transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg) scale(0.8);
}
</style>
