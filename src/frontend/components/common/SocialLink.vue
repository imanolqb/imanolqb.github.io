<<template>
  <li class="social-item">
    <a :href="url" class="social-link" target="_blank" rel="noopener noreferrer">
      <component :is="platformIcon" class="social-icon" />
    </a>
  </li>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue';
import {
  LinkedinIcon,
  TwitterIcon,
  InstagramIcon
} from 'lucide-vue-next';

export default defineComponent({
  name: 'SocialLink',
  components: {
    LinkedinIcon,
    TwitterIcon,
    InstagramIcon
  },
  props: {
    platform: {
      type: String,
      required: true,
      validator: (value: string) => ['linkedin', 'twitter', 'instagram'].includes(value)
    },
    url: {
      type: String,
      required: true
    }
  },
  setup(props) {
    const platformIcon = computed(() => {
      switch(props.platform) {
        case 'linkedin': return 'LinkedinIcon';
        case 'twitter': return 'TwitterIcon';
        case 'instagram': return 'InstagramIcon';
        default: return 'LinkedinIcon';
      }
    });

    return {
      platformIcon
    };
  }
});
</script>

