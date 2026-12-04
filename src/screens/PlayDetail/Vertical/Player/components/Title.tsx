import { View } from 'react-native'
import { usePlayerMusicInfo } from '@/store/player/hook'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import Text from '@/components/common/Text'


export default () => {
  const musicInfo = usePlayerMusicInfo()
  const theme = useTheme()

  return (
    <View style={styles.container}>
      <Text style={styles.name} size={20} numberOfLines={1}>{musicInfo.name || ''}</Text>
      <Text style={styles.singer} size={13} color={theme['c-text-secondary']} numberOfLines={1}>{musicInfo.singer || ''}</Text>
    </View>
  )
}

const styles = createStyle({
  container: {
    width: '100%',
    paddingHorizontal: 4,
    paddingBottom: 2,
  },
  name: {
    fontWeight: '600',
    letterSpacing: -0.2,
  },
  singer: {
    marginTop: 3,
  },
})
