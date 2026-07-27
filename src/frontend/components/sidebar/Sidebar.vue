<template>
  <aside class="sidebar">
    <div class="sidebar-info">
      <figure class="avatar-box">
        <img :src="avatar" alt="Imanol Bermúdez" width="80">
      </figure>

      <div class="info-content">
        <h1 class="name">Imanol Benito</h1>
        <h1 class="name">Quintero Bermúdez</h1>
        <p class="title">{{ t('sidebar.job-title') }}</p>
      </div>
    </div>

    <div class="sidebar-info_more">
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
            platform="linkedin"
            url="https://www.linkedin.com/in/imanolqb"
        />
        <SocialLink
            platform="twitter"
            url="https://x.com/imanolqb"
        />
        <SocialLink
            platform="instagram"
            url="https://www.instagram.com/imanolqb26"
        />
      </ul>
    </div>
  </aside>
</template>

<script lang="ts">
import {defineComponent, ref} from 'vue';
import { useI18n } from 'vue-i18n';
import ContactItem from '@/frontend/components/sections/ContactItem.vue';
import SocialLink from '@/frontend/components/common/SocialLink.vue';
import { contactEmail } from '@/backend/profile/contact';
import avatar from '@/assets/images/imanol-image.png.jpg';

import { IonIcon } from '@ionic/vue';
import { mailOutline } from 'ionicons/icons';
import { calendarOutline } from 'ionicons/icons';
import { locationOutline } from 'ionicons/icons';

// Importa los íconos correctamente
import mailIcon from '@/assets/images/mail-outline.svg';
import calendarIcon from '@/assets/images/calendar-outline.svg';
import locationIcon from '@/assets/images/location-outline.svg';

export default defineComponent({
  name: 'AppSidebar',
  components: {
    ContactItem,
    SocialLink,
    IonIcon
  },
  setup() {
    const { t } = useI18n();
    const isExpanded = ref(false);

    return {
      avatar,
      t,
      mailIcon,
      calendarIcon,
      locationIcon,
      mailOutline,
      calendarOutline,
      locationOutline,
      contactEmail,
      isExpanded
    };
  }
});
</script>

