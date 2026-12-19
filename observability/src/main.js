import { init, mount } from 'imp'
import { installFakeApi } from './fake-api/fake-api.js'
import { translations } from './i18n.js'
import { root } from './root.js'
import { darkTheme, lightTheme } from './theme.js'

// There is no backend: the fake API answers /api in the page, so a static
// host serves the whole app.
installFakeApi()

// The language and the theme that the person picked last win, then the browser's language and
// the dark theme. A language Beacon does not ship falls back to the first one declared, English.
await init({
  themes: [darkTheme, lightTheme],
  translations,
  lang: navigator.language,
  persist: true,
})

mount('#app', root())
