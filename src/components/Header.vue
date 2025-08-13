<template>
  <header class="header">
    <div class="header-bar">
      <!-- 로고 -->
      <div class="left">
        <div class="logoWrap">
          <a href="/">
            <img class="logoimg" src="../assets/img/3.png" alt="" />
            <div
              class="logoname"
              :class="{
                lightActive: theme === 'light',
                darkActive: theme === 'dark',
              }"
            >
              JK's world
            </div>
          </a>
        </div>
      </div>

      <!-- 테마 버튼 -->
      <div class="center">
        <section class="ChangeTheme">
          <div class="mode-container" :class="theme">
            <button
              class="theme-btn light"
              :class="{ active: theme === 'light' }"
              @click="changeTheme('light')"
            >
              light
            </button>
            <button
              class="theme-btn dark"
              :class="{ active: theme === 'dark' }"
              @click="changeTheme('dark')"
            >
              dark
            </button>
          </div>
        </section>
      </div>

      <!-- 메뉴 -->
      <div class="right">
        <div
          class="category"
          :class="{
            lightActive: theme === 'light',
            darkActive: theme === 'dark',
          }"
        >
          <a
            class="home"
            :class="{
              lightActive: theme === 'light',
              darkActive: theme === 'dark',
            }"
            href="/"
            >Home</a
          >
          <a
            class="aboutme"
            :class="{
              lightActive: theme === 'light',
              darkActive: theme === 'dark',
            }"
            href="/AboutMe"
            >AboutMe</a
          >
          <a
            class="project"
            :class="{
              lightActive: theme === 'light',
              darkActive: theme === 'dark',
            }"
            href="/Project"
            >Project</a
          >
          <a
            class="qna"
            :class="{
              lightActive: theme === 'light',
              darkActive: theme === 'dark',
            }"
            href="/QnA"
            >Q&A</a
          >
        </div>
      </div>
    </div>
  </header>
</template>

<script lang="ts" src="./Header.ts"></script>

<style>
@import "../assets/css/Header.css";
</style>
