import { createI18n } from '@/lang/i18n'


export default async() => {
  global.i18n = createI18n('zh_cn')
}
