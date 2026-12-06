<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { slides } from "../data/diseases";
import AppIcon from "./AppIcon.vue";

const props = defineProps<{
  title: string;
  closeHref: string;
  embedUrl?: string;
  downloadUrl?: string;
  embedError?: string;
}>();
const slide = ref(0);
const presenting = ref(false);
const closeButton = ref<HTMLAnchorElement | null>(null);

watch(
  () => props.title,
  () => {
    slide.value = 0;
  },
);

function previous() {
  slide.value = Math.max(0, slide.value - 1);
}
function next() {
  slide.value = Math.min(slides.length - 1, slide.value + 1);
}
async function togglePresentation() {
  presenting.value = !presenting.value;
  try {
    if (presenting.value && !document.fullscreenElement)
      await document.documentElement.requestFullscreen();
    else if (!presenting.value && document.fullscreenElement)
      await document.exitFullscreen();
  } catch {
    /* Fullscreen is optional; presentation mode still works. */
  }
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") window.location.href = props.closeHref;
  if (props.embedUrl) return;
  if (event.key === "ArrowLeft") previous();
  if (event.key === "ArrowRight") next();
}
onMounted(() => {
  window.addEventListener("keydown", onKeydown);
  nextTick(() => closeButton.value?.focus());
});
onBeforeUnmount(() => {
  window.removeEventListener("keydown", onKeydown);
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
});
</script>

<template>
  <div
    class="viewer"
    :class="{ 'viewer--presenting': presenting }"
    role="dialog"
    aria-modal="true"
    :aria-label="title"
  >
    <div class="viewer__topbar">
      <a
        ref="closeButton"
        class="icon-button"
        aria-label="Close presentation"
        :href="closeHref"
      >
        <AppIcon name="close" />
      </a>
      <span class="viewer__title">{{ title }}</span>
      <a
        v-if="downloadUrl"
        class="button button--mint viewer__download"
        :href="downloadUrl"
        download
        ><AppIcon name="download" :size="17" /> Download</a
      >
    </div>
    <div class="viewer__stage" :class="{ 'viewer__stage--embed': embedUrl }">
      <div v-if="embedError" class="viewer__error" role="alert">
        <h2>Presentation unavailable</h2>
        <p>{{ embedError }}</p>
      </div>
      <iframe
        v-else-if="embedUrl"
        class="viewer__embed"
        :src="embedUrl"
        :title="title"
        allowfullscreen
      ></iframe>
      <div v-else class="slide">
        <span class="eyebrow">{{ title }}</span>
        <span class="slide__number"
          >{{ String(slide + 1).padStart(2, "0") }} /
          {{ String(slides.length).padStart(2, "0") }}</span
        >
        <h2>{{ slides[slide.value] }}</h2>
        <p>Placeholder slide – the uploaded presentation will show here.</p>
        <span class="slide__line" aria-hidden="true"></span>
      </div>
    </div>
    <div class="viewer__controls">
      <button
        v-if="!embedUrl"
        class="button button--soft"
        :disabled="slide === 0"
        @click="previous"
      >
        Previous
      </button>
      <button class="button button--primary" @click="togglePresentation">
        <AppIcon name="play" :size="16" />{{
          presenting ? "Exit present" : "Present"
        }}
      </button>
      <button
        v-if="!embedUrl"
        class="button button--soft"
        :disabled="slide === slides.length - 1"
        @click="next"
      >
        Next
      </button>
    </div>
  </div>
</template>
