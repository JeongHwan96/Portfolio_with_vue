<template>
  <div :class="theme">
    <Header :theme="theme" @sendchangeTheme="handleThemeChange" />
    <router-view :theme="theme" @sendchangeTheme="handleThemeChange" />
    <Footer></Footer>
  </div>
</template>

<script lang="ts" src="./App.ts"></script>

<style>
@import "./assets/css/App.css";
</style>
