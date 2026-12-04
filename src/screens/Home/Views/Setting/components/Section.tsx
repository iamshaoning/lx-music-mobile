import { View } from 'react-native'

import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import Text from '@/components/common/Text'


interface Props {
  title: string
  children: React.ReactNode | React.ReactNode[]
}

export default ({ title, children }: Props) => {
  const theme = useTheme()

  return (
    <View style={styles.container}>
      <View style={styles.titleRow}>
        <View style={{ ...styles.accent, backgroundColor: theme['c-accent'] }} />
        <Text style={styles.title} size={17} color={theme['c-font']}>{title}</Text>
      </View>
      <View style={{ ...styles.card, backgroundColor: theme['c-surface-subtle'] }}>
        {children}
      </View>
    </View>
  )
}


const styles = createStyle({
  container: {
    // paddingLeft: 10,
    // backgroundColor: 'rgba(0,0,0,0.2)',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingTop: 24,
    paddingBottom: 10,
  },
  accent: {
    width: 3,
    height: 16,
    borderRadius: 2,
    marginRight: 8,
  },
  title: {
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  card: {
    marginLeft: 12,
    marginRight: 12,
    borderRadius: 14,
    paddingTop: 2,
    paddingBottom: 2,
    overflow: 'hidden',
  },
})
