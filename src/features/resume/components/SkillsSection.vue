<template>
  <section class="ui-section" aria-labelledby="skills-title">
    <h3 id="skills-title" class="ui-section-title">
      <span class="ui-icon-box"><Wrench aria-hidden="true" /></span>
      {{ t('resume.skills.title') }}
    </h3>

    <div class="skills-grid">
      <div v-for="group in groups" :key="group.id" class="ui-card skill-group">
        <h4 class="skill-group__title">{{ t(`resume.skills.groups.${group.id}`) }}</h4>
        <ul class="ui-chip-list">
          <li v-for="item in group.items" :key="item" class="ui-chip">{{ item }}</li>
        </ul>
      </div>

      <div class="ui-card skill-group">
        <h4 class="skill-group__title">{{ t('resume.skills.languages.title') }}</h4>
        <ul class="languages">
          <li v-for="language in languages" :key="language.id" class="languages__item">
            <span>{{ t(`resume.skills.languages.${language.id}`) }}</span>
            <span class="languages__level">
              {{ language.level === 'native' ? t('resume.skills.languages.native') : language.level }}
            </span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
import { Wrench } from 'lucide-vue-next';
import { skillGroups, spokenLanguages } from '@/content/resume/skills';

defineOptions({ name: 'SkillsSection' });

const { t } = useI18n();
const groups = skillGroups;
const languages = spokenLanguages;
</script>

<style scoped>
.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr));
  gap: 0.875rem;
}

.skill-group {
  padding: 1rem 1.1rem;
}

.skill-group__title {
  margin-bottom: 0.75rem;
  color: var(--color-text-muted);
  font-family: var(--font-sans);
  font-size: var(--text-xs);
  font-weight: var(--fw-600);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.languages {
  display: grid;
  gap: 0.5rem;
}

.languages__item {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  font-size: var(--text-sm);
}

.languages__level {
  color: var(--color-text-subtle);
}
</style>
