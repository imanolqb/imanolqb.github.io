import './shared/styles/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import i18n from './app/i18n'
import App from './app/App.vue'
import router from './app/router'
import { syncDocumentMetadata } from './app/seo'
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

syncDocumentMetadata(router, i18n)

app.mount('#app')
