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
          :institution="t('resume.experience.planimatik.company')"
          :title="t('resume.experience.planimatik.position')"
          :period="t('resume.experience.planimatik.date')"
          :text="t('resume.experience.planimatik.description')"
      />
      <TimelineItem
          :institution="t('resume.experience.aida.company')"
          :title="t('resume.experience.aida.position')"
          :period="t('resume.experience.aida.date')"
          :text="t('resume.experience.aida.description')"
      />
      <TimelineItem
          :institution="t('resume.experience.internship.company')"
          :title="t('resume.experience.internship.position')"
          :period="t('resume.experience.internship.date')"
          :text="t('resume.experience.internship.description')"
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
      codeWorkingOutline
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

