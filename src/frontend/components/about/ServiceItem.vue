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

