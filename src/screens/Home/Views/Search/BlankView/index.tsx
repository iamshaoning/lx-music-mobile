import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import HistorySearch, { type HistorySearchType } from './HistorySearch'
import HotSearch, { type HotSearchType } from './HotSearch'
import { createStyle } from '@/utils/tools'
import { LIST_BOTTOM_INSET } from '@/config/constant'
import Button from '@/components/common/Button'
import Text from '@/components/common/Text'
import { useTheme } from '@/store/theme/hook'
import { useI18n } from '@/lang'

interface BlankViewProps {
  onSearch: (keyword: string) => void
  onOpenSonglist: () => void
  onOpenLeaderboard: () => void
}
type Source = LX.OnlineSource | 'all'

export interface BlankViewType {
  show: (source: Source) => void
}

export default forwardRef<BlankViewType, BlankViewProps>(({ onSearch, onOpenSonglist, onOpenLeaderboard }, ref) => {
  const theme = useTheme()
  const t = useI18n()
  const [visible, setVisible] = useState(false)
  const hotSearchRef = useRef<HotSearchType>(null)
  const historySearchRef = useRef<HistorySearchType>(null)

  const handleShow = (source: Source) => {
    hotSearchRef.current?.show(source)
    historySearchRef.current?.show()
  }

  useImperativeHandle(ref, () => ({
    show(source) {
      if (visible) handleShow(source)
      else {
        setVisible(true)
        requestAnimationFrame(() => {
          handleShow(source)
        })
      }
    },
  }), [visible])

  return (
    visible
      ? (
          <ScrollView>
            <View style={styles.content}>
              <View style={styles.entryRow}>
                <Button style={{ ...styles.entryBtn, backgroundColor: theme['c-surface-subtle'] }} onPress={onOpenSonglist}>
                  <Text size={14}>{t('nav_songlist')}</Text>
                </Button>
                <Button style={{ ...styles.entryBtn, backgroundColor: theme['c-surface-subtle'] }} onPress={onOpenLeaderboard}>
                  <Text size={14}>{t('nav_top')}</Text>
                </Button>
              </View>
              <HotSearch ref={hotSearchRef} onSearch={onSearch} />
              <HistorySearch ref={historySearchRef} onSearch={onSearch} />
            </View>
          </ScrollView>
        )
      : null
  )
})


const styles = createStyle({
  content: {
    paddingBottom: 15 + LIST_BOTTOM_INSET,
    paddingLeft: 15,
    paddingRight: 15,
  },
  entryRow: {
    flexDirection: 'row',
    gap: 12,
    paddingTop: 12,
  },
  entryBtn: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 12,
    paddingBottom: 12,
    borderRadius: 12,
  },
})
