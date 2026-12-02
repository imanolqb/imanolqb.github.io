<template>
  <section class="ui-section" aria-labelledby="services-title">
    <h3 id="services-title" class="ui-section-title">{{ t('about.services.title') }}</h3>
    <ul class="service-list">
      <ServiceItem
        v-for="service in services"
        :key="service.titleKey"
        :icon="service.icon"
        :title="t(service.titleKey)"
        :text="t(service.textKey)"
      />
    </ul>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { serviceDefinitions } from '@/content/about/services';
import ServiceItem from '@/features/about/components/ServiceItem.vue';

defineOptions({ name: 'ServicesSection' });

const { t } = useI18n();
const services = serviceDefinitions;
</script>

<style scoped>
.service-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}

@media (min-width: 640px) {
  .service-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
