<template>
  <section class="timeline">
    <div class="title-wrapper">
      <div class="icon-box">
        <ion-icon :icon="bookOutline" class="ion-icon"></ion-icon>
      </div>
      <h3 class="h3">{{ t('resume.education.title') }}</h3>
    </div>

    <ol class="timeline-list">
      <TimelineItem
        v-for="education in educationItems"
        :key="education.id"
        :title="t(`${education.i18nBase}.title`)"
        :institution="t(`${education.i18nBase}.institution`)"
        :period="t(`${education.i18nBase}.date`)"
        :text="t(`${education.i18nBase}.description`)"
      />
    </ol>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import TimelineItem from '@/features/resume/components/TimelineItem.vue';
import { IonIcon } from '@ionic/vue';
import { bookOutline } from 'ionicons/icons';
import { resume } from '@/content/resume/jsonResume';

export default defineComponent({
  name: 'EducationSection',
  components: {
    TimelineItem,
    IonIcon
  },
  setup() {
    const { t } = useI18n();

    return {
      t,
      bookOutline,
      educationItems: resume.education
    };
  }
});
</script>

<style scoped>
/* .\src\features\resume\components\EducationSection.vue */
.timeline {
  margin-bottom: 30px;
}

.ion-icon {
  width: 25px;
  height: 25px;
  color: var(--md-sys-color-primary);
}

.title-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
}

.timeline-list {
  font-size: var(--fs-6);
  margin-left: 45px;
}

@media (min-width: 580px) {
  .timeline-list {
    margin-left: 65px;
  }
}
</style>

