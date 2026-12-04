import { memo } from 'react'

import { Pressable, StyleSheet } from 'react-native'

import CheckBox, { type CheckBoxProps } from '@/components/common/CheckBox'
import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'


export default memo((props: CheckBoxProps) => {
  const theme = useTheme()

  const handlePress = () => {
    if (props.disabled) return
    if (props.need && props.check) return
    props.onChange(!props.check)
  }

  return (
    <Pressable
      style={{ ...styles.container, borderBottomColor: theme['c-separator'] }}
      onPress={handlePress}
      android_ripple={{ color: theme.isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)', borderless: false }}
    >
      <CheckBox {...props} disableTouch />
    </Pressable>
  )
})

const styles = createStyle({
  container: {
    paddingLeft: 16,
    paddingRight: 16,
    minHeight: 48,
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
})
