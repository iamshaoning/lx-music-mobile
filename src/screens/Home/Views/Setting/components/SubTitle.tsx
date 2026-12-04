import { memo } from 'react'

import { StyleSheet, View } from 'react-native'
import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import Text from '@/components/common/Text'

export default memo(({ title, children, divider = true }: {
  title: string
  children: React.ReactNode | React.ReactNode[]
  divider?: boolean
}) => {
  const theme = useTheme()

  return (
    <View style={{
      ...styles.container,
      paddingTop: divider ? 10 : 0,
      borderTopWidth: divider ? StyleSheet.hairlineWidth : 0,
      borderTopColor: theme['c-separator'],
    }}>
      <Text style={styles.title} size={14} color={theme['c-font']}>{title}</Text>
      {children}
    </View>
  )
})


const styles = createStyle({
  container: {
    paddingLeft: 16,
    paddingRight: 16,
    marginBottom: 8,
    marginTop: 8,
  },
  title: {
    marginBottom: 8,
    fontWeight: '600',
  },
})
