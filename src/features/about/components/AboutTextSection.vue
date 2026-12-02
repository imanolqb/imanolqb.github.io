<template>
  <section class="ui-prose">
    <p v-html="t('about.text.p1')"></p>
    <p v-html="t('about.text.p2')"></p>
    <p v-html="t('about.text.p3')"></p>
    <p v-html="t('about.text.p4')"></p>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';

defineOptions({ name: 'AboutTextSection' });

const { t } = useI18n();
</script>
