<template>
  <aside class="sidebar" :class="{ 'is-expanded': isExpanded }">
    <div class="sidebar-info">
      <figure class="avatar-box">
        <img :src="avatar" alt="Imanol BermÃºdez" width="80">
      </figure>

      <div class="info-content">
        <h1 class="name">Imanol Benito</h1>
        <h1 class="name">Quintero Bermúdez</h1>
        <p class="title">{{ t('sidebar.job-title') }}</p>
      </div>

      <button
        class="sidebar-toggle"
        type="button"
        :aria-expanded="isExpanded"
        aria-controls="sidebar-details"
        :aria-label="toggleLabel"
        @click="toggleSidebar"
      >
        <ChevronDown class="sidebar-toggle-icon" aria-hidden="true" />
      </button>
    </div>

    <div id="sidebar-details" class="sidebar-info_more">
      <div class="separator"></div>

      <ul class="contacts-list">
        <ContactItem
            :icon="mailOutline"
            :title="t('sidebar.contact-email-title')"
            :content="contactEmail"
            type="email"
        />

        <ContactItem
            :icon="calendarOutline"
            :title="t('sidebar.contact-birthday-title')"
            :content="t('sidebar.contact-birthday')"
            type="text"
        />

        <ContactItem
            :icon="locationOutline"
            :title="t('sidebar.contact-location-title')"
            :content="t('sidebar.contact-location')"
            type="text"
        />
      </ul>

      <div class="separator"></div>

      <ul class="social-list">
        <SocialLink
            v-for="link in socialLinks"
            :key="link.platform"
            :platform="link.platform"
            :url="link.url"
        />
      </ul>
    </div>
  </aside>
</template>

<script lang="ts">
import { computed, defineComponent, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { ChevronDown } from 'lucide-vue-next';
import ContactItem from '@/shared/components/contact/ContactItem.vue';
import SocialLink from '@/shared/components/common/SocialLink.vue';
import { contactEmail, socialLinks } from '@/content/profile/contact';
import avatar from '@/assets/images/imanol-image.png.jpg';

import { mailOutline } from 'ionicons/icons';
import { calendarOutline } from 'ionicons/icons';
import { locationOutline } from 'ionicons/icons';

export default defineComponent({
  name: 'AppSidebar',
  components: {
    ChevronDown,
    ContactItem,
    SocialLink
  },
  setup() {
    const { t } = useI18n();
    const isExpanded = ref(false);

    const toggleLabel = computed(() =>
      t(isExpanded.value ? 'sidebar.collapse_details' : 'sidebar.expand_details')
    );

    const toggleSidebar = () => {
      isExpanded.value = !isExpanded.value;
    };

    return {
      avatar,
      t,
      isExpanded,
      toggleLabel,
      toggleSidebar,
      mailOutline,
      calendarOutline,
      locationOutline,
      contactEmail,
      socialLinks
    };
  }
});
</script>

<style scoped>
/* .\src\shared\components\sidebar\Sidebar.vue */
/* Estilos del sidebar (mantÃ©n los que ya tienes) */
.sidebar {
  background: var(--md-sys-color-surface-container-low);
  border: 1px solid var(--md-sys-color-outline-variant);
  border-radius: var(--md-sys-shape-corner-extra-large);
  padding: 15px;
  box-shadow: var(--md-sys-elevation-1);
  z-index: 1;
}

.sidebar-info {
  position: relative;
  display: flex;
  align-items: center;
  gap: 15px;
}

.sidebar-info_more {
  opacity: 1;
  visibility: visible;
}

.sidebar-toggle {
  position: absolute;
  top: -15px;
  right: -15px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  color: var(--md-sys-color-on-tertiary);
  background: var(--md-sys-color-tertiary);
  border: 1px solid transparent;
  border-radius: 0 var(--md-sys-shape-corner-large);
  box-shadow: var(--md-sys-elevation-2);
  cursor: pointer;
  transition: var(--transition-1);
  z-index: 2;
}

.sidebar-toggle::before {
  content: "";
  position: absolute;
  inset: 1px;
  border-radius: inherit;
  background: transparent;
  transition: var(--transition-1);
  z-index: -1;
}

.sidebar-toggle:hover,
.sidebar-toggle:focus-visible {
  background: var(--md-sys-color-tertiary);
}

.sidebar-toggle:hover::before,
.sidebar-toggle:focus-visible::before {
  background: rgba(255, 255, 255, var(--md-sys-state-hover-opacity));
}

.sidebar-toggle-icon {
  width: 20px;
  height: 20px;
  transition: transform var(--transition-1);
}

.sidebar.is-expanded .sidebar-toggle-icon {
  transform: rotate(180deg);
}

.avatar-box {
  background: var(--md-sys-color-blue-container);
  border-radius: var(--md-sys-shape-corner-large);
  overflow: hidden;
}

.avatar-box img {
  display: block;
  width: 100%;
  height: auto;
}

.info-content .name {
  color: var(--md-sys-color-on-surface);
  font-size: var(--fs-3);
  font-weight: var(--fw-500);
  margin-bottom: 5px;
}

.info-content .title {
  color: var(--md-sys-color-on-primary);
  background: var(--md-sys-color-primary);
  font-size: var(--fs-8);
  font-weight: var(--fw-300);
  padding: 3px 12px;
  border-radius: var(--md-sys-shape-corner-full);
  display: inline-block;
}

.separator {
  width: 100%;
  height: 1px;
  background: var(--md-sys-color-outline-variant);
  margin: 16px 0;
}

.contacts-list {
  display: grid;
  gap: 16px;
}

.social-list {
  display: flex;
  gap: 15px;
  padding-left: 7px;
}

@media (min-width: 580px) {
  .sidebar {
    padding: 30px;
  }

  .sidebar-toggle {
    top: -30px;
    right: -30px;
  }

  .avatar-box img {
    width: 120px;
  }
}

@media (min-width: 1250px) {
  .sidebar {
    position: sticky;
    top: 60px;
    flex: 0 0 350px;
  }

  .sidebar-info {
    flex-direction: column;
    text-align: center;
  }

  .sidebar-toggle {
    display: none;
  }
}

@media (max-width: 580px) {
  .sidebar {
    padding: 10px;
  }

  .avatar-box img {
    width: 80px;
  }

  .info-content .name {
    font-size: var(--fs-5);
  }

  .info-content .title {
    padding: 2px 8px;
  }

  .contacts-list {
    gap: 10px;
  }

  .social-list {
    gap: 10px;
  }
}
</style>

