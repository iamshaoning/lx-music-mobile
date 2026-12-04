export type ToastPosition = 'top' | 'center' | 'bottom'

export interface AppToastOptions {
  id: number
  message: string
  duration: 'long' | 'short'
  position: ToastPosition
}

const hosts = new Set<(opts: AppToastOptions | null) => void>()
let seq = 0

export const subscribeAppToast = (host: (opts: AppToastOptions | null) => void) => {
  hosts.add(host)
  return () => {
    hosts.delete(host)
  }
}

export const showAppToast = (message: string, duration: 'long' | 'short', position: ToastPosition) => {
  if (!hosts.size) return false
  const opts: AppToastOptions = { id: ++seq, message, duration, position }
  hosts.forEach(host => { host(opts) })
  return true
}
