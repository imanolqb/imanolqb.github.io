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
import { serviceDefinitions } from '@/content/about/services';
import ServiceItem from '@/features/about/components/ServiceItem.vue';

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

<style scoped>
/* .\src\features\about\components\ServicesSection.vue */
.service {
  margin-bottom: 35px;
}

.service-title {
  color: var(--md-sys-color-on-surface);
  font-size: var(--fs-2);
  margin-bottom: 20px;
}

.service-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

@media (min-width: 580px) {
  .service-title {
    margin-bottom: 25px;
  }

  .service-list {
    grid-template-columns: 1fr 1fr;
    gap: 20px 25px;
  }
}
</style>

