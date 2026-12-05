<script setup lang="ts">
defineProps<{
  name:
    | "search"
    | "chevron"
    | "arrow-left"
    | "download"
    | "external"
    | "close"
    | "file"
    | "play";
  size?: number;
}>();
</script>

<template>
  <svg
    :width="size || 20"
    :height="size || 20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'search'">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </template>
    <template v-else-if="name === 'chevron'">
      <path d="m6 9 6 6 6-6" />
    </template>
    <template v-else-if="name === 'arrow-left'">
      <path d="m15 6-6 6 6 6" />
      <path d="M9 12h11" />
    </template>
    <template v-else-if="name === 'download'">
      <path d="M12 4v11m-5-4 5 5 5-5M5 20h14" />
    </template>
    <template v-else-if="name === 'external'">
      <path
        d="M14 4h6v6m0-6-9 9m7 1v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"
      />
    </template>
    <template v-else-if="name === 'close'">
      <path d="m6 6 12 12M18 6 6 18" />
    </template>
    <template v-else-if="name === 'file'">
      <path d="M6 2h8l4 4v16H6z" />
      <path d="M14 2v5h5M9 13h6m-6 4h4" />
    </template>
    <template v-else><path d="m9 5 11 7-11 7z" /></template>
  </svg>
</template>
