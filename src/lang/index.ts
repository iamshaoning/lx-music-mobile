import zh_cn from './zh-cn.json'

type Message = Record<keyof typeof zh_cn, string>

const langs = [
  {
    name: '简体中文',
    locale: 'zh_cn',
    country: 'cn',
    fallback: true,
    message: zh_cn,
  },
] as const

const langList: Array<{
  name: string
  locale: (typeof langs)[number]['locale']
}> = []
type Messages = Record<(typeof langs)[number]['locale'], Message>

const messages: Messages = {
  zh_cn,
}

langs.forEach(item => {
  langList.push({
    name: item.name,
    locale: item.locale,
  })
})

export {
  langList,
  messages,
}

export type {
  Messages,
  Message,
}

export * from './i18n'
