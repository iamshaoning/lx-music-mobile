import { useEffect, useRef, useState } from 'react'
import { Animated, View } from 'react-native'

import Text from './Text'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import { scaleSizeH } from '@/utils/pixelRatio'
import { subscribeAppToast, type AppToastOptions } from '@/utils/appToast'

const DURATION = {
  short: 1800,
  long: 3200,
}

export default () => {
  const theme = useTheme()
  const [toast, setToast] = useState<AppToastOptions | null>(null)
  const opacity = useRef(new Animated.Value(0)).current
  const hideTimer = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => subscribeAppToast(setToast), [])

  useEffect(() => {
    if (!toast) return
    if (hideTimer.current) clearTimeout(hideTimer.current)
    opacity.stopAnimation()
    opacity.setValue(0)
    Animated.timing(opacity, {
      toValue: 1,
      duration: 160,
      useNativeDriver: true,
    }).start()
    hideTimer.current = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => { setToast(null) })
    }, DURATION[toast.duration])
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current)
    }
  }, [toast, opacity])

  if (!toast) return null

  const positionStyle = toast.position === 'top'
    ? styles.top
    : toast.position === 'center'
      ? styles.center
      : styles.bottom

  return (
    <View style={styles.container} pointerEvents="none">
      <Animated.View style={{ ...styles.toastWrap, ...positionStyle, opacity }}>
        <View style={{ ...styles.toast, backgroundColor: theme['c-surface-elevated'], borderColor: theme['c-separator'] }}>
          <Text size={13} numberOfLines={4} color={theme['c-font']}>{toast.message}</Text>
        </View>
      </Animated.View>
    </View>
  )
}


const styles = createStyle({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    zIndex: 1000,
    elevation: 1000,
    alignItems: 'center',
  },
  toastWrap: {
    position: 'absolute',
    maxWidth: '82%',
    alignItems: 'center',
  },
  top: {
    top: scaleSizeH(80),
  },
  center: {
    top: '42%',
  },
  bottom: {
    bottom: scaleSizeH(110),
  },
  toast: {
    paddingLeft: 14,
    paddingRight: 14,
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 10,
    borderWidth: 1,
  },
})
