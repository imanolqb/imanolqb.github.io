<template>
  <li class="timeline-item">
    <h4 class="h4 timeline-item-institution" v-html="institution"></h4>
    <h4 class="h4 timeline-item-title" v-html="title"></h4>
    <span v-html="period"></span>
    <p class="timeline-text" v-html="text"></p>
  </li>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'TimelineItem',
  props: {
    title: {
      type: String,
      required: true
    },
    institution: {
      type: String,
      default: ''
    },
    period: {
      type: String,
      required: true
    },
    text: {
      type: String,
      required: true
    }
  }
});
</script>

<style scoped>
/* .\src\features\resume\components\TimelineItem.vue */
.timeline-item {
  position: relative;
  margin-bottom: 20px;
}

.timeline-item:not(:last-child)::before {
  content: "";
  position: absolute;
  top: -25px;
  left: -30px;
  width: 1px;
  height: calc(100% + 50px);
  background: var(--md-sys-color-outline-variant);
}

.timeline-item::after {
  content: "";
  position: absolute;
  top: 5px;
  left: -33px;
  height: 6px;
  width: 6px;
  background: var(--md-sys-color-tertiary);
  border-radius: 50%;
  box-shadow: 0 0 0 4px var(--md-sys-color-tertiary-container);
}

.timeline-item-title {
  font-size: var(--fs-6);
  line-height: 1.3;
  margin-bottom: 7px;
  font-style: italic;
}

.timeline-item-institution {
  font-size: var(--fs-6);
  line-height: 1.3;
  margin-bottom: 7px;
}

.timeline-text {
  color: var(--md-sys-color-on-surface-variant);
  font-weight: var(--fw-300);
  line-height: 1.6;
}

@media (min-width: 580px) {
  .timeline-item:not(:last-child)::before {
    left: -40px;
  }

  .timeline-item::after {
    height: 8px;
    width: 8px;
    left: -43px;
  }
}
</style>

