import '@fontsource-variable/inter'
import '@fontsource-variable/space-grotesk'
import './shared/styles/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import i18n from './app/i18n'
import App from './app/App.vue'
import router from './app/router'
import { syncDocumentMetadata } from './app/seo'
import { initTheme } from './shared/composables/useTheme'

initTheme()

const app = createApp(App)

app.use(createPinia())
app.use(i18n)
app.use(router)

syncDocumentMetadata(router, i18n)

app.mount('#app')
