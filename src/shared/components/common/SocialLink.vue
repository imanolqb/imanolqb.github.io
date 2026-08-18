<template>
  <li class="social-item">
    <a :href="url" class="social-link" target="_blank" rel="noopener noreferrer">
      <img :src="platformIconUrl" :alt="`${platform} logo`" class="social-icon" />
    </a>
  </li>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import type { PropType } from 'vue';
import type { SocialPlatform } from '@/content/profile/contact';

const dashboardIconBaseUrl = 'https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg';

const platformIconUrls: Record<SocialPlatform, string> = {
  linkedin: `${dashboardIconBaseUrl}/linkedin.svg`,
  x: `${dashboardIconBaseUrl}/x.svg`,
  instagram: `${dashboardIconBaseUrl}/instagram.svg`
};

export default defineComponent({
  name: 'SocialLink',
  props: {
    platform: {
      type: String as PropType<SocialPlatform>,
      required: true
    },
    url: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const platformIconUrl = computed(() => platformIconUrls[props.platform]);

    return {
      platformIconUrl
    };
  }
});
</script>

<style scoped>
/* .\src\shared\components\common\SocialLink.vue */
.social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background-color: var(--md-sys-color-surface-container-low);
  box-shadow: var(--md-sys-elevation-1);
  transition: background-color var(--transition-1), box-shadow var(--transition-1), transform var(--transition-1);
}

.social-icon {
  width: 18px;
  height: 18px;
  object-fit: contain;
  transition: transform var(--transition-1);
}

.social-link:hover {
  background-color: var(--md-sys-color-tertiary);
  box-shadow: var(--md-sys-elevation-2);
  transform: translateY(-3px);
}

.social-link ion-icon {
  color: var(--md-sys-color-primary);
  font-size: 18px;
  transition: color var(--transition-1);
}

.social-link:hover ion-icon {
  color: var(--md-sys-color-on-tertiary);
}
</style>

