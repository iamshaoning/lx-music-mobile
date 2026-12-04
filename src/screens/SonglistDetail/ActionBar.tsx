import { memo } from 'react'
import { View } from 'react-native'
import Button from '@/components/common/Button'

import { createStyle } from '@/utils/tools'
import { pop } from '@/navigation'
import { useTheme } from '@/store/theme/hook'
import commonState from '@/store/common/state'
import Text from '@/components/common/Text'
import { handleCollect, handlePlay } from './listAction'
import songlistState from '@/store/songlist/state'
import { useI18n } from '@/lang'
import { useListInfo } from './state'
// import { NAV_SHEAR_NATIVE_IDS } from '@/config/constant'

export default memo(() => {
  const theme = useTheme()
  const t = useI18n()
  const info = useListInfo()

  const back = () => {
    void pop(commonState.componentIds.songlistDetail!)
  }

  const handlePlayAll = () => {
    if (!songlistState.listDetailInfo.info.name) return
    void handlePlay(info.id, info.source, songlistState.listDetailInfo.list)
  }

  const handleCollection = () => {
    if (!songlistState.listDetailInfo.info.name) return
    void handleCollect(info.id, info.source, songlistState.listDetailInfo.info.name || info.name)
  }

  return (
    <View style={styles.container}>
      <Button onPress={handleCollection} style={{ ...styles.controlBtn, backgroundColor: theme['c-surface-subtle'] }}>
        <Text style={styles.controlBtnText} color={theme['c-font']}>{t('collect_songlist')}</Text>
      </Button>
      <Button onPress={handlePlayAll} style={{ ...styles.controlBtn, backgroundColor: theme['c-accent'] }}>
        <Text style={styles.controlBtnText} color="#fff">{t('play_all')}</Text>
      </Button>
      <Button onPress={back} style={styles.backBtn}>
        <Text style={styles.controlBtnText} color={theme['c-text-secondary']}>{t('back')}</Text>
      </Button>
    </View>
  )
})

const styles = createStyle({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    flexGrow: 0,
    flexShrink: 0,
    paddingLeft: 12,
    paddingRight: 8,
    paddingBottom: 12,
    gap: 8,
  },
  controlBtn: {
    flexGrow: 1,
    flexShrink: 1,
    paddingTop: 9,
    paddingBottom: 9,
    paddingLeft: 12,
    paddingRight: 12,
    borderRadius: 20,
  },
  backBtn: {
    flexGrow: 0,
    flexShrink: 0,
    paddingTop: 9,
    paddingBottom: 9,
    paddingLeft: 10,
    paddingRight: 10,
  },
  controlBtnText: {
    fontSize: 13,
    fontWeight: '500',
    textAlign: 'center',
  },
})
