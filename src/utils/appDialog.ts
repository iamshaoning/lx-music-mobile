import { Alert } from 'react-native'

export interface AppDialogButton {
  text: string
  value: string
  primary?: boolean
}

export interface AppDialogOptions {
  title?: string
  message: string
  buttons: AppDialogButton[]
  bgClose?: boolean
}

const hosts = new Set<(opts: AppDialogOptions | null) => void>()
let pending: { opts: AppDialogOptions, resolve: (value: string | undefined) => void } | null = null

export const subscribeAppDialog = (host: (opts: AppDialogOptions | null) => void) => {
  hosts.add(host)
  if (pending) host(pending.opts)
  return () => {
    hosts.delete(host)
  }
}

// 界面尚未挂载时（如启动初始化阶段）退回系统弹窗，避免流程卡死
const showNativeDialog = async(opts: AppDialogOptions): Promise<string | undefined> => {
  return new Promise(resolve => {
    Alert.alert(opts.title ?? '', opts.message, opts.buttons.map(btn => ({
      text: btn.text,
      onPress: () => { resolve(btn.value) },
    })), {
      cancelable: opts.bgClose !== false,
      onDismiss: () => { resolve(undefined) },
    })
  })
}

export const showAppDialog = async(opts: AppDialogOptions): Promise<string | undefined> => {
  if (!hosts.size) return showNativeDialog(opts)
  if (pending) {
    const previous = pending
    previous.resolve(undefined)
  }
  return new Promise(resolve => {
    pending = { opts, resolve }
    hosts.forEach(host => { host(opts) })
  })
}

export const finishAppDialog = (value?: string) => {
  const target = pending
  pending = null
  hosts.forEach(host => { host(null) })
  target?.resolve(value)
}
