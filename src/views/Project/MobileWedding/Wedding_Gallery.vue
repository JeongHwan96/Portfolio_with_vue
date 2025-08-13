<template>
  <div class="container">
    <div class="players">
      <div
        class="player"
        v-for="(weddingphoto, index) in photo"
        :key="weddingphoto.identifier"
        @click="openModal(index)"
      >
        <div class="image" :class="weddingphoto.className">
          <img
            class="modal-image"
            :src="getImageUrl(weddingphoto.className)"
            alt="웨딩 이미지"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" src="./Wedding_Gallery.ts"></script>
<style scoped src="../../../assets/css/Wedding_Gallery.css"></style>
