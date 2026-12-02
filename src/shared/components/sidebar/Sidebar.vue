<template>
  <aside class="profile" :class="{ 'is-expanded': isExpanded }" :aria-label="t('sidebar.label')">
    <div class="profile__head">
      <figure class="profile__avatar">
        <img :src="avatar" alt="Imanol Quintero Bermúdez" width="240" height="240">
      </figure>

      <div class="profile__identity">
        <h1 class="profile__name">
          <span>Imanol Benito</span>
          <span>Quintero Bermúdez</span>
        </h1>
        <p class="profile__role">{{ t('sidebar.job-title') }}</p>
      </div>

      <button
        class="profile__toggle"
        type="button"
        :aria-expanded="isExpanded"
        aria-controls="profile-details"
        :aria-label="toggleLabel"
        :title="toggleLabel"
        @click="isExpanded = !isExpanded"
      >
        <ChevronDown class="profile__toggle-icon" aria-hidden="true" />
      </button>
    </div>

    <div id="profile-details" class="profile__details">
      <div class="profile__details-inner">
        <ul class="profile__contacts">
          <ContactItem
            :icon="Mail"
            :title="t('sidebar.contact-email-title')"
            :content="contactEmail"
            :href="`mailto:${contactEmail}`"
          />
          <ContactItem
            :icon="MapPin"
            :title="t('sidebar.contact-location-title')"
            :content="t('sidebar.contact-location')"
          />
          <ContactItem
            :icon="Calendar"
            :title="t('sidebar.contact-birthday-title')"
            :content="t('sidebar.contact-birthday')"
          />
        </ul>

        <ul class="profile__social">
          <SocialLink
            v-for="link in socialLinks"
            :key="link.platform"
            :platform="link.platform"
            :url="link.url"
          />
        </ul>

        <a :href="cvHref" download class="ui-btn ui-btn--primary profile__cta">
          <Download aria-hidden="true" />
          {{ t('resume.download_cv') }}
        </a>
      </div>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { Calendar, ChevronDown, Download, Mail, MapPin } from 'lucide-vue-next';
import ContactItem from '@/shared/components/contact/ContactItem.vue';
import SocialLink from '@/shared/components/common/SocialLink.vue';
import { contactEmail, socialLinks } from '@/content/profile/contact';
import { getCvHref } from '@/content/resume/cv';
import avatar from '@/assets/images/imanol-image.png.jpg';

defineOptions({ name: 'AppSidebar' });

const { t, locale } = useI18n();
const isExpanded = ref(false);

const toggleLabel = computed(() =>
  t(isExpanded.value ? 'sidebar.collapse_details' : 'sidebar.expand_details')
);
const cvHref = computed(() => getCvHref(locale.value));
</script>

<style scoped>
.profile {
  position: relative;
  padding: 1rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-md);
}

.profile__head {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.profile__avatar {
  flex-shrink: 0;
  width: 4.5rem;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: 0 0 0 1px var(--color-border), 0 0 0 4px var(--color-accent-soft);
}

.profile__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.profile__identity {
  min-width: 0;
  flex: 1;
}

.profile__name {
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.3em;
  font-size: var(--text-lg);
  font-weight: var(--fw-600);
}

.profile__role {
  display: inline-block;
  margin-top: 0.4rem;
  padding: 0.2rem 0.65rem;
  color: var(--color-accent);
  background: var(--color-accent-soft);
  border: 1px solid var(--color-accent-ring);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: var(--fw-600);
}

.profile__toggle {
  display: inline-grid;
  place-items: center;
  flex-shrink: 0;
  align-self: flex-start;
  width: 2.25rem;
  height: 2.25rem;
  color: var(--color-text-muted);
  background: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-full);
  transition: color var(--transition-1), border-color var(--transition-1), transform var(--transition-1);
}

.profile__toggle:hover {
  color: var(--color-accent);
  border-color: var(--color-accent-ring);
}

.profile__toggle:active {
  transform: scale(0.92);
}

.profile__toggle-icon {
  width: 1.1rem;
  height: 1.1rem;
  transition: transform var(--transition-2);
}

.profile.is-expanded .profile__toggle-icon {
  transform: rotate(180deg);
}

/* Plegado con grid-template-rows: anima a la altura real, sin max-height mágicos */
.profile__details {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows var(--transition-2), visibility 0s linear var(--dur-base);
}

.profile.is-expanded .profile__details {
  grid-template-rows: 1fr;
  visibility: visible;
  transition: grid-template-rows var(--transition-2), visibility 0s;
}

.profile__details-inner {
  min-height: 0;
  overflow: hidden;
}

.profile__contacts {
  display: grid;
  gap: 1rem;
  margin-top: 1.25rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--color-border);
}

.profile__social {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1.25rem;
}

.profile__cta {
  width: 100%;
  margin-top: 1.25rem;
}

@media (min-width: 640px) {
  .profile {
    padding: 1.5rem;
  }

  .profile__avatar {
    width: 5.5rem;
  }

  .profile__contacts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .profile__cta {
    width: auto;
  }
}

/* Escritorio: tarjeta lateral fija y siempre desplegada */
@media (min-width: 1024px) {
  .profile__head {
    flex-direction: column;
    text-align: center;
  }

  .profile__avatar {
    width: 8.5rem;
    border-radius: var(--radius-xl);
  }

  .profile__name {
    flex-direction: column;
    font-size: var(--text-xl);
  }

  .profile__toggle {
    display: none;
  }

  .profile__details {
    grid-template-rows: 1fr;
    visibility: visible;
  }

  .profile__contacts {
    grid-template-columns: minmax(0, 1fr);
  }

  .profile__social {
    justify-content: center;
  }

  .profile__cta {
    width: 100%;
  }
}
</style>
