<template>
  <li class="service-item">
    <div class="service-icon-box">
      <img :src="icon" :alt="title + ' icon'" width="40">
    </div>
    <div class="service-content-box">
      <h4 class="h4 service-item-title">{{ title }}</h4>
      <p class="service-item-text">{{ text }}</p>
    </div>
  </li>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'ServiceItem',
  props: {
    icon: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    text: {
      type: String,
      required: true
    }
  },
});
</script>

<style scoped>
/* .\src\features\about\components\ServiceItem.vue */
.service-item {
  position: relative;
  background: var(--md-sys-color-surface-container);
  padding: 20px;
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-large);
  box-shadow: var(--md-sys-elevation-1);
  z-index: 1;
}

.service-item::before {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--md-sys-color-surface-container-lowest);
  border-radius: inherit;
  z-index: -1;
}

.service-icon-box {
  margin-bottom: 10px;
  text-align: center;
}

.service-content-box {
  text-align: center;
}

.service-item-title {
  color: var(--md-sys-color-on-surface);
  font-size: var(--fs-4);
  margin-bottom: 7px;
}

.service-item-text {
  color: var(--md-sys-color-on-surface-variant);
  font-size: var(--fs-6);
  font-weight: var(--fw-300);
  line-height: 1.6;
}

@media (min-width: 580px) {
  .service-item {
    display: flex;
    justify-content: flex-start;
    align-items: flex-start;
    gap: 18px;
    padding: 30px;
  }

  .service-icon-box {
    margin-bottom: 0;
    margin-top: 5px;
  }

  .service-content-box {
    text-align: left;
  }
}
</style>

