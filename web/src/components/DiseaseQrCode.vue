<script setup lang="ts">
import { useQRCode } from "@vueuse/integrations/useQRCode";

const props = defineProps<{
  pageUrl: string;
}>();

const qrCode = useQRCode(props.pageUrl, {
  width: 144,
  margin: 2,
  color: {
    dark: "#22284b",
    light: "#ffffff",
  },
});
</script>

<template>
  <section class="share-section" aria-labelledby="share-section-title">
    <h2 id="share-section-title" class="resource-section__heading">Share</h2>
    <div class="qr-code" aria-labelledby="qr-code-title">
      <div class="qr-code__description">
        <h3 id="qr-code-title">Share this disease</h3>
        <p>Scan the QR code to open this page on another device.</p>
        <a
          class="qr-code__download"
          :href="qrCode"
          download="disease-page-qr-code.png"
        >
          Download the QR code
        </a>
      </div>
      <img
        class="qr-code__image"
        :src="qrCode"
        alt="QR code linking to this disease page"
        width="144"
        height="144"
      />
    </div>
  </section>
</template>

<style scoped>
.share-section {
  margin-top: 36px;
}

.qr-code {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 14px;
  padding: 21px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
}

.qr-code h3 {
  margin: 0 0 6px;
  font-family: "Manrope", sans-serif;
  font-size: 15px;
}

.qr-code p {
  max-width: 300px;
  margin: 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.6;
}

.qr-code__download {
  display: inline-block;
  margin-top: 12px;
  color: var(--indigo);
  font-size: 13px;
  font-weight: 600;
}

.qr-code__image {
  display: block;
  flex: none;
  width: 144px;
  height: 144px;
}

@media (max-width: 480px) {
  .qr-code {
    align-items: flex-start;
    gap: 16px;
    padding: 18px;
  }

  .qr-code__image {
    width: 112px;
    height: 112px;
  }
}
</style>
