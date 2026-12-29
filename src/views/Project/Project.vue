<template>
  <div class="projectPage">
    <div class="onepage" :style="{ top: headerHeight + 'px' }">
      <div class="swiper-container" ref="onepage">
        <div class="swiper-wrapper">
          <section
            class="swiper-slide projectSection"
            v-for="group in groups"
            :key="group.title"
          >
            <div class="sectionInner">
              <h2 class="sectionTitle">{{ group.title }}</h2>
              <div class="panels">
                <button
                  type="button"
                  class="panel"
                  :class="project.style"
                  v-for="project in group.projects"
                  :key="project.title"
                  @click="openProject(project.open)"
                >
                  <img class="panelImage" :src="project.image" :alt="project.title" />
                  <span class="panelText">
                    <span class="panelScript">{{ project.script }}</span>
                    <span class="panelTitle">{{ project.title }}</span>
                    <span class="panelDesc">{{ project.desc }}</span>
                  </span>
                  <span class="panelMore">자세히 보기</span>
                </button>
              </div>
            </div>
          </section>
        </div>
        <div class="swiper-pagination" ref="pagination"></div>
      </div>
    </div>

    <CareModal
      :class="{ showModal: isShow, noneModal: !caremodalcheck }"
      @sendmodalOpen="getModaldata"
      :theme="theme"
    />
    <ManagerModal
      :class="{
        managershowModal: isManagerShow,
        managernoneModal: !managermodalcheck,
      }"
      @sendmanagermodalOpen="getmanagerModaldata"
      :theme="theme"
    />
    <MobileWedding
      :class="{
        WeddingCheck: isMobileWeddingSHow,
        WeddingnoneModal: !isMobileWeddingSHow,
      }"
      @sendmobileweddingmodalOpen="getWeddingdata"
      :theme="theme"
    />
    <Portfolio
      :class="{
        portfolioCheck: isPortfolioShow,
        portfoliononeModal: !isPortfolioShow,
      }"
      @sendportfoliomodalOpen="getportfoliodata"
      :theme="theme"
    />
    <EVD007SLModal
      :class="{
        showModal: isEVD007SLNKShow,
        noneModal: !EVD007SLNKmodalcheck,
      }"
      @sendNKmodalOpen="getNKModaldata"
      :theme="theme"
    />
    <EVW007SLModal
      :class="{
        SKshowModal: isEVW007SKShow,
        SKnoneModal: !EVW007SKmodalcheck,
      }"
      @sendSKmodalOpen="getSKModaldata"
      :theme="theme"
    />
  </div>
</template>

<script lang="ts" src="./Project.ts"></script>

<style>
@import '../../assets/css/Project.css';
</style>
