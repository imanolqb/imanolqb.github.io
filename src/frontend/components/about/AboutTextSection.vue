<template>
  <section class="about-text">
    <p v-html="t('about.text.p1')"></p>
    <p v-html="t('about.text.p2')"></p>
    <p v-html="t('about.text.p3')"></p>
    <p v-html="t('about.text.p4')"></p>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';

export default defineComponent({
  name: 'AboutTextSection',
  setup() {
    const { t } = useI18n();
    return { t };
  }
});
</script>

