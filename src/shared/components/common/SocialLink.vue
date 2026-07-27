<template>
  <li class="social-item">
    <a :href="url" class="social-link" target="_blank" rel="noopener noreferrer">
      <component :is="platformIcon" class="social-icon" />
    </a>
  </li>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import type { PropType } from 'vue';
import {
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon
} from 'lucide-vue-next';
import type { SocialPlatform } from '@/content/profile/contact';

const platformIcons = {
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  instagram: InstagramIcon
};

export default defineComponent({
  name: 'SocialLink',
  components: {
    LinkedinIcon,
    TwitterIcon,
    InstagramIcon
  },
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
    const platformIcon = computed(() => platformIcons[props.platform]);

    return {
      platformIcon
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
  stroke: var(--md-sys-color-primary);
  width: 18px;
  height: 18px;
  transition: stroke var(--transition-1);
}

.social-link:hover .social-icon {
  stroke: var(--md-sys-color-on-tertiary);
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

