import './frontend/styles/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import i18n from './frontend/i18n'
import App from './frontend/App.vue'
import router from './frontend/router'
import { IonicVue } from '@ionic/vue';
import { addIcons } from 'ionicons';
import { closeOutline } from 'ionicons/icons';

addIcons({
  closeOutline
});

const app = createApp(App)

app.use(createPinia())
app.use(i18n)
app.use(router)
app.use(IonicVue)

app.mount('#app')
