import { useEffect, useRef, useState } from 'react'
import { Animated, Pressable } from 'react-native'

import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'

interface DropdownPanelProps {
  visible: boolean
  top: number
  onClose: () => void
  // 固定高度（用于不同下拉面板之间保持一致）
  height?: number | `${number}%`
  children: React.ReactNode
}

// 页内下拉面板，带展开/收起动画
export default ({ visible, top, onClose, height, children }: DropdownPanelProps) => {
  const theme = useTheme()
  const [mounted, setMounted] = useState(visible)
  const anim = useRef(new Animated.Value(visible ? 1 : 0)).current

  useEffect(() => {
    if (visible) {
      anim.setValue(0)
      setMounted(true)
      requestAnimationFrame(() => {
        Animated.timing(anim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: true,
        }).start()
      })
    } else {
      Animated.timing(anim, {
        toValue: 0,
        duration: 140,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) setMounted(false)
      })
    }
  }, [visible, anim])

  if (!mounted) return null

  return (
    <>
      <Pressable style={{ ...styles.mask, top }} onPress={onClose} />
      <Animated.View style={{
        ...styles.panel,
        top,
        height,
        backgroundColor: theme['c-surface-elevated'],
        opacity: anim,
        transform: [{
          translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] }),
        }],
      }}>
        {children}
      </Animated.View>
    </>
  )
}

const styles = createStyle({
  mask: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 4,
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  panel: {
    position: 'absolute',
    left: 8,
    right: 8,
    maxHeight: '70%',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 8,
    zIndex: 5,
  },
})
