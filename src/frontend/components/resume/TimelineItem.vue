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

