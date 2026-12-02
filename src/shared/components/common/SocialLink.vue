<template>
  <li>
    <a
      :href="url"
      class="social-link"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="labels[platform]"
      :title="labels[platform]"
    >
      <span class="social-link__icon" :style="{ '--icon': `url(&quot;${icons[platform]}&quot;)` }" aria-hidden="true"></span>
    </a>
  </li>
</template>

<script setup lang="ts">
import { logoGithub, logoInstagram, logoLinkedin, logoX } from 'ionicons/icons';
import type { SocialPlatform } from '@/content/profile/contact';

defineOptions({ name: 'SocialLink' });

defineProps<{
  platform: SocialPlatform;
  url: string;
}>();

// Logos de marca como máscara CSS: heredan el color del texto y cambian con el tema.
const icons: Record<SocialPlatform, string> = {
  linkedin: logoLinkedin,
  github: logoGithub,
  x: logoX,
  instagram: logoInstagram
};

const labels: Record<SocialPlatform, string> = {
  linkedin: 'LinkedIn',
  github: 'GitHub',
  x: 'X',
  instagram: 'Instagram'
};
</script>

<style scoped>
.social-link {
  display: inline-grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  color: var(--color-text-muted);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  transition:
    color var(--transition-1),
    background-color var(--transition-1),
    border-color var(--transition-1),
    transform var(--transition-1);
}

.social-link:hover {
  color: var(--color-accent);
  background: var(--color-accent-soft);
  border-color: var(--color-accent-ring);
  transform: translateY(-2px);
}

.social-link:active {
  transform: translateY(0) scale(0.94);
}

.social-link__icon {
  width: 1.1rem;
  height: 1.1rem;
  background-color: currentColor;
  -webkit-mask: var(--icon) center / contain no-repeat;
  mask: var(--icon) center / contain no-repeat;
}
</style>
