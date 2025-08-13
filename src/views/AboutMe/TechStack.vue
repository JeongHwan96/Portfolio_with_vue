<template>
  <div class="techstack-container">
    <h2 class="section-title">
      <img
        loading="lazy"
        class="icon"
        src="../../assets/img/techicon.svg"
        alt=""
      />
      Tech Stack
    </h2>

    <div class="tech-category">
      <h3>QA / QE</h3>
      <ul>
        <li v-for="(item, index) in qaStack" :key="'qa' + index">{{ item }}</li>
      </ul>
    </div>

    <div class="tech-category">
      <h3>Web</h3>
      <ul>
        <li v-for="(item, index) in webStack" :key="'web' + index">
          {{ item }}
        </li>
      </ul>
    </div>
  </div>
</template>
<style>
@import "../../assets/css/TechStack.css";
</style>
<script lang="ts" src="./TechStack.ts"></script>
