<template>
  <div
    :class="{ lightActive: theme === 'light', darkActive: theme === 'dark' }"
  >
    <div class="modal-btn">
      <img
        loading="lazy"
        class="CloseButton"
        @click="WeddingModalClose"
        src="../../../assets/img/Close.png"
        alt=""
      />
    </div>

    <div class="modal-container">
      <div class="Mobile_Wedding_Poster_ImageSection">
        <div class="Wedding_Poster_Wrap">
          <img
            loading="lazy"
            class="PosterImage"
            src="../../../assets/img/WeddingPoster.png"
            alt=""
          />
        </div>
      </div>

      <div class="CareExplaneSection">
        <div class="careTitleSection">
          <div class="caretitle">Summary</div>
          <div class="caretitleSub">Mobile Wedding Invitation</div>
        </div>

        <div class="careDurationSection">
          <div class="careDuration">Duration</div>
          <div class="careDurationSub">25.07 ~</div>
        </div>

        <div class="careissuemanagementSection">
          <div class="careissue">사용 기술 및 언어</div>
          <div class="UesedTech">Vue, TypeScript, CSS, FireBase</div>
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
          <WeddingGallery></WeddingGallery>
        </div>

        <div class="MainTestItem_Description_Wrap">
          <ul>
            <li class="MainTestItem_Description">
              내년(2026년) 결혼식에 사용할 모바일 청첩장을 구현 하였습니다
            </li>
            <li class="MainTestItem_Description">
              VUE와 Typescript를 사용하여 Front 단을 구현 하였습니다
            </li>
            <li class="MainTestItem_Description">
              방명록 기능을 구현 하기 위해 FireBase를 사용 하였습니다
            </li>
            <li class="MainTestItem_Description">
              지도 부분은 Kakao Map API와 Tmap,kakao Navi API를 사용 하여 기능을
              구현 하였습니다
            </li>
            <li class="MainTestItem_Description">
              자동화 검증을 연습을 위해 Cypress를 사용 하여 검증을 진행 중에
              있습니다
            </li>
            <li class="MainTestItem_Description">
              좀 더 자세히 보고 싶으시면
              <a
                href="https://jeonghwan96.github.io/wedding-invite/"
                target="_blank"
                rel="noopener noreferrer"
                class="link"
                >여기</a
              >
              를 눌러주세요<br /><br />
              ※ 해당 페이지는 모바일 기준으로 제작 하여 모바일 해상도를 사용
              하는 것을 권장 합니다
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./MobileWedding.ts"></script>

<style>
@import '../../../assets/css/MobileWedding.css';
</style>
