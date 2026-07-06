<script setup lang="ts">
</script>

<template>
  <nav>
    <router-link to="/">Home</router-link>
    <span> | </span>
    <router-link to="/about">About</router-link>
  </nav>
  <router-view />
</template>
