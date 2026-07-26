<template>
  <div class="icon-box">
    <ion-icon :name="icon"></ion-icon>
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'IconBox',
  props: {
    icon: {
      type: String,
      required: true
    }
  }
});
</script>

