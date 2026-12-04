import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { Animated, PanResponder, View } from 'react-native'
import { useKeyboard } from '@/utils/hooks'

import Pic from './components/Pic'
import Title from './components/Title'
import Status from './components/Status'
import PlayInfo from './components/PlayInfo'
import ControlBtn from './components/ControlBtn'
import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import { useSettingValue } from '@/store/setting/hook'
import { BorderWidths } from '@/theme'
import { playNext, playPrev } from '@/core/player/player'
import { usePageVisible } from '@/store/common/hook'
import { COMPONENT_IDS } from '@/config/constant'

const SLIDE_OFFSET = 12

export default memo(({ isHome = false }: { isHome?: boolean }) => {
  const { keyboardShown } = useKeyboard()
  const theme = useTheme()
  const autoHidePlayBar = useSettingValue('common.autoHidePlayBar')
  const [autoUpdate, setAutoUpdate] = useState(true)
  const titleY = useRef(new Animated.Value(0)).current
  const titleOpacity = useRef(new Animated.Value(1)).current
  const coverOpacity = useRef(new Animated.Value(1)).current

  usePageVisible([COMPONENT_IDS.home], useCallback((visible) => {
    if (isHome) setAutoUpdate(visible)
  }, [isHome]))

  // 切歌时只让内部文本与封面过渡，播放栏本身保持不动
  const switchMusic = useCallback((direction: 'next' | 'prev') => {
    Animated.parallel([
      Animated.timing(titleY, { toValue: SLIDE_OFFSET, duration: 100, useNativeDriver: true }),
      Animated.timing(titleOpacity, { toValue: 0, duration: 100, useNativeDriver: true }),
      Animated.timing(coverOpacity, { toValue: 0, duration: 110, useNativeDriver: true }),
    ]).start(() => {
      if (direction === 'next') void playNext()
      else void playPrev()
      // 新文本从下方进入，避免横向滑动时盖住左侧封面
      titleY.setValue(SLIDE_OFFSET)
      Animated.parallel([
        Animated.timing(titleY, { toValue: 0, duration: 180, useNativeDriver: true }),
        Animated.timing(titleOpacity, { toValue: 1, duration: 180, useNativeDriver: true }),
        Animated.timing(coverOpacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      ]).start()
    })
  }, [coverOpacity, titleOpacity, titleY])

  const panResponder = useMemo(() => PanResponder.create({
    // 仅识别左右滑动切歌；进度条和播放按钮不在该区域内
    onMoveShouldSetPanResponder: (evt, gesture) => Math.abs(gesture.dx) > 16 && Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.5,
    onPanResponderMove: (evt, gesture) => {
      // 跟随手指逐渐变淡并轻微下沉，不做横向位移，避免遮住封面
      titleOpacity.setValue(Math.max(0, 1 - Math.abs(gesture.dx) / 80))
      titleY.setValue(Math.min(SLIDE_OFFSET, Math.abs(gesture.dx) * 0.12))
    },
    onPanResponderRelease: (evt, gesture) => {
      if (gesture.dx <= -50) {
        switchMusic('next')
      } else if (gesture.dx >= 50) {
        switchMusic('prev')
      } else {
        Animated.parallel([
          Animated.timing(titleY, { toValue: 0, duration: 140, useNativeDriver: true }),
          Animated.timing(titleOpacity, { toValue: 1, duration: 140, useNativeDriver: true }),
        ]).start()
      }
    },
  }), [switchMusic, titleOpacity, titleY])

  const playerComponent = useMemo(() => (
    <View style={styles.outer}>
      <View style={{
        ...styles.card,
        backgroundColor: theme['c-surface'],
        borderColor: theme['c-separator'],
      }}>
        <View style={styles.topRow}>
          <View style={styles.swipeArea} {...panResponder.panHandlers}>
            <Animated.View style={{ opacity: coverOpacity }}>
              <Pic isHome={isHome} />
            </Animated.View>
            <Animated.View style={{ ...styles.center, opacity: titleOpacity, transform: [{ translateY: titleY }] }}>
              <Title isHome={isHome} />
              <Status autoUpdate={autoUpdate} size={11} />
            </Animated.View>
          </View>
          <View style={styles.right}>
            <ControlBtn />
          </View>
        </View>
        <PlayInfo autoUpdate={autoUpdate} />
      </View>
    </View>
  ), [theme, isHome, panResponder, titleY, titleOpacity, coverOpacity, autoUpdate])

  return autoHidePlayBar && keyboardShown ? null : playerComponent
})


const styles = createStyle({
  outer: {
    paddingHorizontal: 10,
    paddingTop: 4,
    paddingBottom: 6,
  },
  card: {
    width: '100%',
    flexDirection: 'column',
    paddingLeft: 12,
    paddingRight: 6,
    paddingTop: 8,
    paddingBottom: 3,
    borderRadius: 16,
    borderWidth: BorderWidths.normal,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  swipeArea: {
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 1,
    flexShrink: 1,
  },
  center: {
    flexDirection: 'column',
    flexGrow: 1,
    flexShrink: 1,
    paddingLeft: 10,
    paddingRight: 4,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
    flexGrow: 0,
    flexShrink: 0,
  },
})
