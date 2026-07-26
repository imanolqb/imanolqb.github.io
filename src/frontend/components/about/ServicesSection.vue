<template>
  <section class="service">
    <h3 class="h3 service-title">{{ t('about.services.title') }}</h3>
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

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import { serviceDefinitions } from '@/backend/about/services';
import ServiceItem from '@/frontend/components/about/ServiceItem.vue';

export default defineComponent({
  name: 'ServicesSection',
  components: {
    ServiceItem
  },
  setup() {
    const { t } = useI18n();

    return {
      t,
      services: serviceDefinitions
    };
  }
});
</script>

