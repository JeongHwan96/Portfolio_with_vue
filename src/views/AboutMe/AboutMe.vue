<template>
  <div>
    <!-- introduceMeWrap -->
    <div class="introduceMeWrap">
      <h1 class="About">
        <img loading="lazy" src="../../assets/img/abouticon.svg" alt="" />About
        Me
      </h1>
      <p class="introducemyself">Introduce My Self</p>
    </div>

    <!-- myimgWrap -->
    <div class="myimgWrap">
      <img loading="lazy" class="myimg" src="../../assets/img/my1.png" alt="" />
    </div>
    <!-- introducetextWrap -->
    <div class="introduceTextWrap">
      <h2 class="Aboutitle">QA/QE 테스터 김정환 입니다</h2>
      <ul class="intro-list">
        <li><i class="fas fa-briefcase"></i> 5년차 QA/QE 테스터입니다.</li>
        <li><i class="fas fa-code"></i> 약 2년간 Web 개발 경력이 있습니다.</li>
        <li>
          <i class="fas fa-search"></i> 사용자 관점과 기술 관점 모두에서 이슈
          탐색을 지향합니다.
        </li>
        <li>
          <i class="fas fa-lightbulb"></i> 개발 경험을 기반으로 Ad-hoc Testing을
          선호합니다.
        </li>
        <li>
          <i class="fas fa-question-circle"></i> 추가로 궁금한 점은
          <a class="about_qna" href="/QnA/">Q&A 탭</a>을 확인해주세요.
        </li>
      </ul>
    </div>

    <!-- techstackWrap -->
    <TechStack></TechStack>

    <!-- careerWrap -->
    <div class="careerWrap">
      <h2>
        <img
          loading="lazy"
          class="careericon"
          src="../../assets/img/careericon.svg"
          alt=""
        />My Career
      </h2>
      <div class="career-timeline">
        <div class="timeline-line"></div>
        <!-- 수직 선 추가 -->

        <div
          class="career-item"
          v-for="(item, index) in careers"
          :key="index"
          :class="'fade-in'"
        >
          <div class="career-year-wrap">
            <div class="career-dot"></div>
            <div class="career-year">{{ item.period }}</div>
          </div>
          <div class="career-desc">
            <h3>{{ item.title }}</h3>
            <ul>
              <li v-for="(task, i) in item.tasks" :key="i">{{ task }}</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./AboutMe.ts"></script>

<style>
@import "../../assets/css/AboutMe.css";
</style>
