<template>
  <div class="introduceMeWrap">
    <h1 class="About">
      <img
        loading="lazy"
        style="width: 48px; margin-right: 1%"
        src="../../assets/img/project.svg"
        alt=""
      />
      Project
    </h1>
    <p
      class="introducemyproject"
      :class="{ IntroducedarkActive: theme === 'dark' }"
    >
      프로젝트에 투입되어 작업하거나 개인 프로젝트로 제작한 프로젝트를
      정리하였습니다
    </p>

    <div class="projectWrap">
      <!-- LG e-centric Project Group -->
      <div class="projectGroup">
        <ProjectCard
          title="LG e-centric Care"
          :image="require('@/assets/img/ecentriccare.png')"
          label="Web"
          :showModal="isShow"
          @imageClick="careModalOpen"
        >
          <CareModal
            :class="{ showModal: isShow, noneModal: !caremodalcheck }"
            @sendmodalOpen="getModaldata"
            :theme="theme"
          />
        </ProjectCard>

        <ProjectCard
          title="LG e-centric Manager"
          :image="require('@/assets/img/ecentricmanager.png')"
          label="Web"
          :showModal="isManagerShow"
          @imageClick="managerModalOpen"
        >
          <ManagerModal
            :class="{
              managershowModal: isManagerShow,
              managernoneModal: !managermodalcheck,
            }"
            @sendmanagermodalOpen="getmanagerModaldata"
            :theme="theme"
          />
        </ProjectCard>
      </div>

      <!-- MobileWedding Project Group -->
      <div class="projectGroup">
        <ProjectCard
          title="모바일 청첩장"
          :image="require('@/assets/img/weddingMain.png')"
          label="Web"
          :showModal="isMobileWeddingSHow"
          @imageClick="MobileWeddingModalOpen"
        >
          <MobileWedding
            :class="{
              WeddingCheck: isMobileWeddingSHow,
              WeddingnoneModal: !isMobileWeddingSHow,
            }"
            @sendmobileweddingmodalOpen="getWeddingdata"
            s
            :theme="theme"
          />
        </ProjectCard>
        <ProjectCard
          title="개인 포트폴리오 Cypress 검증"
          :image="require('@/assets/img/portfolio.png')"
          label="Web"
          :showModal="isPortfolioShow"
          @imageClick="PortfolioOpen"
        >
          <Portfolio
            :class="{
              portfolioCheck: isPortfolioShow,
              portfoliononeModal: !isPortfolioShow,
            }"
            @sendportfoliomodalOpen="getportfoliodata"
            s
            :theme="theme"
          />
        </ProjectCard>
      </div>

      <!-- Lundry Crew Application Group -->
      <!-- <div class="projectGroup">
        <ProjectCard
          title="LundryCrew App 검증"
          :image="require('@/assets/img/EVW007SK_transparent.png')"
          label="Application"
          :showModal="isEVW007SKShow"
          @imageClick="EVW007SKModalOpen"
        >
          <EVW007SLModal
            :class="{
              SKshowModal: isEVW007SKShow,
              SKnoneModal: !EVW007SKmodalcheck,
            }"
            @sendSKmodalOpen="getSKModaldata"
            :theme="theme"
          />
        </ProjectCard>
        <ProjectCard
          title="LundryCrew Delivery App 검증"
          :image="require('@/assets/img/EVW007SK_transparent.png')"
          label="Application"
          :showModal="isEVW007SKShow"
          @imageClick="EVW007SKModalOpen"
        >
          <EVW007SLModal
            :class="{
              SKshowModal: isEVW007SKShow,
              SKnoneModal: !EVW007SKmodalcheck,
            }"
            @sendSKmodalOpen="getSKModaldata"
            :theme="theme"
          />
        </ProjectCard>
      </div> -->
      <!-- EV Charger Project Group -->
      <div class="projectGroup">
        <ProjectCard
          title="EVW007SL-NK 완속 모델 S/W 검증"
          :image="require('@/assets/img/EVW007SL-NK_transparent.png')"
          label="Device S/W"
          :showModal="isEVD007SLNKShow"
          @imageClick="SLNKModalOpen"
          :darkMode="theme === 'dark'"
        >
          <EVD007SLModal
            :class="{
              showModal: isEVD007SLNKShow,
              noneModal: !EVD007SLNKmodalcheck,
            }"
            @sendNKmodalOpen="getNKModaldata"
            :theme="theme"
          />
        </ProjectCard>

        <ProjectCard
          title="EVW007SK 완속 모델 S/W 검증"
          :image="require('@/assets/img/EVW007SK_transparent.png')"
          label="Device S/W"
          :showModal="isEVW007SKShow"
          @imageClick="EVW007SKModalOpen"
        >
          <EVW007SLModal
            :class="{
              SKshowModal: isEVW007SKShow,
              SKnoneModal: !EVW007SKmodalcheck,
            }"
            @sendSKmodalOpen="getSKModaldata"
            s
            :theme="theme"
          />
        </ProjectCard>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./Project.ts"></script>

<style>
@import '../../assets/css/Project.css';
</style>
