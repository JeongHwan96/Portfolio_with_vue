<template>
  <div
    :class="{ lightActive: theme === 'light', darkActive: theme === 'dark' }"
  >
    <div class="modal-btn">
      <img
        loading="lazy"
        class="CloseButton"
        @click="portfolioModalClose"
        src="../../../assets/img/Close.png"
        alt=""
      />
    </div>

    <div class="modal-container">
      <div class="Mobile_Wedding_Poster_ImageSection">
        <div class="Wedding_Poster_Wrap">
          <img
            loading="lazy"
            class="PortfolioImg"
            src="../../../assets/img/portfolio.png"
            alt=""
          />
        </div>
      </div>

      <div class="CareExplaneSection">
        <div class="careTitleSection">
          <div class="caretitle">Summary</div>
          <div class="caretitleSub">personal portfolio site</div>
        </div>

        <div class="careDurationSection">
          <div class="careDuration">Duration</div>
          <div class="careDurationSub">25.05 ~</div>
        </div>

        <div class="careissuemanagementSection">
          <div class="careissue">사용 기술 및 언어</div>
          <div class="UesedTech">Vue, TypeScript, CSS, Swiper</div>
        </div>

        <div class="careissuemanagementSection">
          <div class="careissue">자동화 검증 툴</div>
          <div class="UesedTech">Cypress</div>
        </div>

        <div class="careCategorySection">
          <div class="carecategory">Category</div>
          <div class="carecategorySub">Web</div>
        </div>
      </div>

      <div class="line" :class="{ darkMode: theme === 'dark' }"></div>

      <div class="MainTest_Item_Wrap">
        <div class="descriptionImgWrap">
          <h2 class="MainTestItem_Title">Description</h2>
        </div>

        <div class="MainTestItem_Description_Wrap">
          <ul>
            <li class="MainTestItem_Description">
              개인 포트폴리오 사이트를 제작 하고 자동화 검증을 진행 하였습니다다
            </li>
            <li class="MainTestItem_Description">
              VUE와 Typescript를 사용하여 Front 단을 구현 하였습니다
            </li>
            <li class="MainTestItem_Description">
              자동화 검증을 연습을 위해 Cypress를 사용 하여 검증을 진행 중에
              있습니다
            </li>
          </ul>
          <div class="line" :class="{ darkMode: theme === 'dark' }"></div>
        </div>
        <div class="descriptionImgWrap">
          <h2 class="MainTestItem_Title">테스트 자동화</h2>
          <ul>
            <li class="MainTestItem_Description">
              개인 포트폴리오 사이트를 제작 하고 자동화 검증을 진행 하였습니다다
            </li>
            <li class="MainTestItem_Description">
              Cypress 도구를 사용하여 검증을 진행 하였습니다
            </li>
          </ul>

          <h2 class="MainTestItem_Title">중요 검증 범위</h2>
          <ul>
            <li class="MainTestItem_Description">Light, Dark Mode 동작 검증</li>
            <li class="MainTestItem_Description">
              Light, Dark Mode 연속 변경 동작 검증
            </li>
            <li class="MainTestItem_Description">메인 화면 스크롤 동작 검증</li>
            <li class="MainTestItem_Description">
              스크롤 시 Header Bar 동작 검증
            </li>
          </ul>
        </div>
        <div class="line" :class="{ darkMode: theme === 'dark' }"></div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./Portfolio.ts"></script>

<style>
@import '../../../assets/css/Portfolio.css';
</style>
