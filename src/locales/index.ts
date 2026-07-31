import { createI18n } from 'vue-i18n'
import { useStorage } from '@vueuse/core'

import en from './en.json'
import ch from './ch.json'
import bm from './bm.json'

const LANG_KEY = 'lyricode.portfolio.lang'

const messages = { en, ch, bm }

const i18n = createI18n({
  legacy: false,
  locale: useStorage(LANG_KEY, 'en').value,
  fallbackLocale: 'en',
  messages: messages,
})

export const locale = useStorage<string>(LANG_KEY, 'en')

export { i18n }

export default i18n
