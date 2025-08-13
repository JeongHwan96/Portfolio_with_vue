<template>
  <div class="projectCard">
    <img
      :src="image"
      alt="project"
      class="projectImage"
      :class="{ ManagerdarkMode: darkMode }"
      loading="lazy"
      @click="imageClick"
    />
    <p style="margin: 5% 0">{{ title }}</p>

    <div v-if="!showModal" class="projectLabel">
      {{ label }}
    </div>

    <!-- 모달 슬롯 -->
    <slot></slot>
  </div>
</template>

<script lang="ts">
import { defineComponent } from "vue";

export default defineComponent({
  name: "ProjectCard",
  props: {
    title: { type: String, required: true },
    image: { type: String, required: true },
    label: { type: String, required: true },
    showModal: { type: Boolean, default: false },
    darkMode: { type: Boolean, default: false },
  },
  emits: ["imageClick"],
  methods: {
    imageClick() {
      this.$emit("imageClick");
    },
  },
});
</script>

<style scoped>
/* 기본 스타일은 Project.css에서 관리 */
</style>
