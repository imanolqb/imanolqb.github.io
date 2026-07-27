<template>
  <li class="contact-item">
    <div class="icon-box">
      <ion-icon :icon="icon" class="ion-icon"></ion-icon>
    </div>
    <div class="contact-info">
      <p class="contact-title">{{ title }}</p>
      <a v-if="type === 'email'" :href="`mailto:${content}`" class="contact-link">{{ content }}</a>
      <time v-else-if="type === 'time'">{{ content }}</time>
      <address v-else-if="type === 'address'">{{ content }}</address>
      <span v-else>{{ content }}</span>
    </div>
  </li>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { IonIcon } from '@ionic/vue';

export default defineComponent({
  name: 'ContactItem',
  components: {
    IonIcon
  },
  props: {
    icon: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    content: {
      type: String,
      required: true
    },
    type: {
      type: String,
      required: true,
      validator: (value: string) => ['email', 'text', 'time', 'address'].includes(value)
    }
  }
});
</script>

