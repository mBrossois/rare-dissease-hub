<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import type { DiseaseGroup } from "../data/diseases";
import AppIcon from "./AppIcon.vue";

const props = defineProps<{ groups: DiseaseGroup[] }>();
const query = ref("");
const openGroups = ref(new Set<number>());
const shown = ref(4);
const loadMoreSentinel = ref<HTMLElement | null>(null);
const observer =
  typeof IntersectionObserver === "undefined"
    ? null
    : new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) shown.value += 3;
      });

const matchingGroups = computed(() => {
  const term = query.value.trim().toLocaleLowerCase();
  return props.groups
    .map((group, originalIndex) => ({
      ...group,
      originalIndex,
      diseases:
        !term || group.name.toLocaleLowerCase().includes(term)
          ? group.diseases
          : group.diseases.filter((disease) =>
              disease.name.toLocaleLowerCase().includes(term),
            ),
    }))
    .filter((group) => group.diseases.length > 0);
});
const visibleGroups = computed(() =>
  matchingGroups.value.slice(0, shown.value),
);
const diseaseCount = computed(() =>
  matchingGroups.value.reduce(
    (total, group) => total + group.diseases.length,
    0,
  ),
);
const isOpen = (index: number) =>
  Boolean(query.value.trim()) || openGroups.value.has(index);
function toggleGroup(index: number) {
  const next = new Set(openGroups.value);
  if (next.has(index)) next.delete(index);
  else next.add(index);
  openGroups.value = next;
}
watch(query, () => {
  shown.value = 4;
});
watch(
  loadMoreSentinel,
  (element, previousElement) => {
    if (previousElement) observer?.unobserve(previousElement);
    if (element) observer?.observe(element);
  },
  { flush: "post" },
);
onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <div class="directory">
    <div class="search-wrap">
      <label class="search">
        <AppIcon name="search" :size="21" />
        <span
          class="sr-only"
          style="
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip-path: inset(50%);
          "
          >Search diseases</span
        >
        <input
          v-model="query"
          type="search"
          placeholder="Search a disease, e.g. Lupus"
          autocomplete="off"
        />
      </label>
    </div>
    <main class="directory__main">
      <p class="directory__summary" aria-live="polite">
        <strong>{{ diseaseCount }} diseases</strong> across
        {{ matchingGroups.length }}
        {{ matchingGroups.length === 1 ? "category" : "categories" }}
      </p>
      <div v-if="visibleGroups.length" class="category-grid">
        <section
          v-for="group in visibleGroups"
          :key="group.name"
          class="category"
        >
          <button
            class="category__toggle"
            :aria-expanded="isOpen(group.originalIndex)"
            :aria-controls="`category-${group.originalIndex}`"
            @click="toggleGroup(group.originalIndex)"
          >
            <span class="category__number">{{
              String(group.originalIndex + 1).padStart(2, "0")
            }}</span>
            <span class="category__label"
              ><strong>{{ group.name }}</strong
              ><small>{{ group.diseases.length }} diseases</small></span
            >
            <span
              class="category__chevron"
              :class="{
                'category__chevron--open': isOpen(group.originalIndex),
              }"
              ><AppIcon name="chevron" :size="17"
            /></span>
          </button>
          <Transition name="category-expand">
            <div
              v-if="isOpen(group.originalIndex)"
              :id="`category-${group.originalIndex}`"
              class="category__diseases"
            >
              <div class="category__diseases-inner">
                <a
                  v-for="disease in group.diseases"
                  :key="disease.id"
                  class="disease-link"
                  :href="`/${disease.slug}`"
                >
                  <span>{{ disease.name }}</span
                  ><AppIcon
                    name="chevron"
                    :size="16"
                    style="transform: rotate(-90deg)"
                  />
                </a>
              </div>
            </div>
          </Transition>
        </section>
      </div>
      <div v-else class="empty">
        <div class="empty__icon"><AppIcon name="search" :size="23" /></div>
        <h2>No diseases found</h2>
        <p>
          No disease matches “{{ query }}”.<br />Try another name or browse all
          categories.
        </p>
        <button @click="query = ''">Clear search</button>
      </div>
      <div
        v-if="shown < matchingGroups.length"
        ref="loadMoreSentinel"
        class="load-more-sentinel"
        aria-hidden="true"
      ></div>
      <p v-else-if="matchingGroups.length" class="end-label">
        You’ve reached the end of the list
      </p>
    </main>
  </div>
</template>
