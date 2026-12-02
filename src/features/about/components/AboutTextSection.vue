<template>
  <section>
    <p class="ui-lead about-lead">{{ t('about.lead') }}</p>
    <div class="ui-prose about-text">
      <p v-html="t('about.text.p1')"></p>
      <p v-html="t('about.text.p2')"></p>
      <p v-html="t('about.text.p3')"></p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

defineOptions({ name: 'AboutTextSection' });

const { t } = useI18n();
</script>

<style scoped>
.about-lead {
  margin-top: 0;
  color: var(--color-text);
}

.about-text {
  margin-top: 1.5rem;
}
</style>
