<template>
  <li class="social-item">
    <a :href="url" class="social-link" target="_blank" rel="noopener noreferrer">
      <ion-icon :icon="platformIcon" :aria-label="`${platform} logo`" :class="['social-icon', `social-icon--${platform}`]"></ion-icon>
    </a>
  </li>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import type { PropType } from 'vue';
import { IonIcon } from '@ionic/vue';
import { logoInstagram, logoLinkedin, logoX } from 'ionicons/icons';
import type { SocialPlatform } from '@/content/profile/contact';

// Iconos empaquetados con la app (antes venían de un CDN externo que retiró linkedin.svg y x.svg).
const platformIcons: Record<SocialPlatform, string> = {
  linkedin: logoLinkedin,
  x: logoX,
  instagram: logoInstagram
};

export default defineComponent({
  name: 'SocialLink',
  components: {
    IonIcon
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
  font-size: 18px;
  transition: color var(--transition-1), transform var(--transition-1);
}

.social-icon--linkedin {
  color: var(--color-text);
}

.social-icon--x {
  color: var(--color-text);
}

.social-icon--instagram {
  color: var(--color-text);
}

.social-link:hover {
  background-color: var(--md-sys-color-tertiary);
  box-shadow: var(--md-sys-elevation-2);
  transform: translateY(-3px);
}

.social-link:hover .social-icon {
  color: var(--md-sys-color-on-tertiary);
}
</style>

