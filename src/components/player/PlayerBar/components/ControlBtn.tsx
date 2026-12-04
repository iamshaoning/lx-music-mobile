import { TouchableOpacity, View } from 'react-native'
import LucideIcon from '@/components/common/LucideIcon'
import { useIsPlay } from '@/store/player/hook'
import { useTheme } from '@/store/theme/hook'
import { togglePlay } from '@/core/player/player'
import { createStyle } from '@/utils/tools'

const TogglePlayBtn = () => {
  const isPlay = useIsPlay()
  const theme = useTheme()

  return (
    <TouchableOpacity
      style={{ ...styles.playBtn, backgroundColor: theme['c-accent'] }}
      activeOpacity={0.75}
      onPress={togglePlay}
    >
      <LucideIcon name={isPlay ? 'pause' : 'play'} color="#fff" size={isPlay ? 17 : 18} />
    </TouchableOpacity>
  )
}

export default () => {
  return (
    <View style={styles.container}>
      <TogglePlayBtn />
    </View>
  )
}


const styles = createStyle({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 6,
  },
  playBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginLeft: 4,
    marginRight: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
