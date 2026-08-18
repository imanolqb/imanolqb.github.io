<template>
  <section class="timeline">
    <div class="title-wrapper">
      <div class="icon-box">
        <ion-icon :icon="codeWorkingOutline" class="ion-icon"></ion-icon>
      </div>
      <h3 class="h3">{{ t('resume.experience.title') }}</h3>
    </div>

    <ol class="timeline-list">
      <TimelineItem
        v-for="experience in experienceItems"
        :key="experience.id"
        :institution="t(`${experience.i18nBase}.company`)"
        :title="t(`${experience.i18nBase}.position`)"
        :period="t(`${experience.i18nBase}.date`)"
        :text="t(`${experience.i18nBase}.description`)"
      />
    </ol>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useI18n } from 'vue-i18n';
import TimelineItem from '@/features/resume/components/TimelineItem.vue';
import { IonIcon } from '@ionic/vue';
import { codeWorkingOutline } from 'ionicons/icons';
import { resume } from '@/content/resume/jsonResume';

export default defineComponent({
  name: 'ExperienceTimelineSection',
  components: {
    TimelineItem,
    IonIcon
  },
  setup() {
    const { t } = useI18n();

    return {
      t,
      codeWorkingOutline,
      experienceItems: resume.work
    };
  }
});
</script>

<style scoped>
/* .\src\features\resume\components\ExperienceTimelineSection.vue */
.ion-icon {
  width: 25px;
  height: 25px;
  color: var(--md-sys-color-primary);
}
</style>

