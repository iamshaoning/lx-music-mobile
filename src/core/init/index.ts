import { initSetting } from '@/core/common'
import registerPlaybackService from '@/plugins/player/service'
import initTheme from './theme'
import initI18n from './i18n'
import initUserApi from './userApi'
import initPlayer from './player'
import dataInit from './dataInit'
import { initDeeplink } from './deeplink'
import { setApiSource } from '@/core/apiSource'
import commonActions from '@/store/common/action'
import { bootLog } from '@/utils/bootLog'
import { checkIgnoringBatteryOptimization, checkNotificationPermission } from '@/utils/tools'

let isFirstPush = true
const handlePushedHomeScreen = async() => {
  if (!isFirstPush) return
  isFirstPush = false
  void initDeeplink()
  // 等待界面与自定义弹窗宿主挂载后再检查权限，避免回退到系统原生弹窗样式
  setTimeout(() => {
    void checkNotificationPermission()
    void checkIgnoringBatteryOptimization()
  }, 1200)
}

let isInited = false
export default async() => {
  if (isInited) return handlePushedHomeScreen
  bootLog('Initing...')
  commonActions.setFontSize(global.lx.fontSize)
  bootLog('Font size changed.')
  const setting = await initSetting()
  bootLog('Setting inited.')

  await initTheme(setting)
  bootLog('Theme inited.')
  await initI18n()
  bootLog('I18n inited.')

  await initUserApi(setting)
  bootLog('User Api inited.')

  setApiSource(setting['common.apiSource'])
  bootLog('Api inited.')

  registerPlaybackService()
  bootLog('Playback Service Registered.')
  await initPlayer(setting)
  bootLog('Player inited.')
  await dataInit(setting)
  bootLog('Data inited.')

  isInited ||= true

  return handlePushedHomeScreen
}
