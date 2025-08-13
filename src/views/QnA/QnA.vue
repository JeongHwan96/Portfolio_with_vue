<template>
  <div
    :class="{ lightActive: theme === 'light', darkActive: theme === 'dark' }"
  >
    <div class="qnaWrap">
      <h1 class="About">
        <img
          loading="lazy"
          style="width: 48px; margin: 0 1% 0 0"
          :src="
            theme === 'light' || theme === ''
              ? require('../../assets/img/qna.svg')
              : require('../../assets/img/qnapng.png')
          "
          alt=""
        />FAQ
      </h1>
      <p
        class="introducemyproject"
        :class="{
          IntroducedarkActive: theme === 'dark',
        }"
      >
        자주 질문 하는 항목에 대해 FAQ 형식으로 정리 하였습니다
      </p>
    </div>

    <div class="introduceQnAWrap">
      <div class="qna-wrapper">
        <div
          v-for="(item, index) in qnaList"
          :key="index"
          class="qna-card"
          :class="{ DarkQnACard: theme === 'dark' }"
        >
          <div class="question">{{ item.question }}</div>
          <div class="answer">{{ item.answer }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./QnA.ts"></script>

<style>
@import "@/assets/css/QnA.css";
</style>
