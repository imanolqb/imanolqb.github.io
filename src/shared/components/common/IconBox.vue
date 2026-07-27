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

<style scoped>
/* .\src\shared\components\common\IconBox.vue */
.icon-box {
  position: relative;
  background: var(--md-sys-color-primary-container);
  width: 30px;
  height: 30px;
  border-radius: var(--md-sys-shape-corner-medium);
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  color: var(--md-sys-color-primary);
  box-shadow: var(--md-sys-elevation-1);
  z-index: 1;
}

.icon-box::before {
  content: "";
  position: absolute;
  inset: 1px;
  background: var(--md-sys-color-surface-container-lowest);
  border-radius: inherit;
  z-index: -1;
}

@media (min-width: 580px) {
  .icon-box {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    font-size: 18px;
  }
}
</style>

