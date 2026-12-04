import { TouchableOpacity, View } from 'react-native'
import LucideIcon from '@/components/common/LucideIcon'
import { useTheme } from '@/store/theme/hook'
import { playNext, playPrev, togglePlay } from '@/core/player/player'
import { useIsPlay } from '@/store/player/hook'
import { createStyle } from '@/utils/tools'
import { useWindowSize } from '@/utils/hooks'
import { useMemo } from 'react'

const PrevBtn = ({ size }: { size: number }) => {
  const theme = useTheme()
  const handlePlayPrev = () => {
    void playPrev()
  }
  return (
    <TouchableOpacity style={{ ...styles.cotrolBtn, width: size, height: size }} activeOpacity={0.5} onPress={handlePlayPrev}>
      <LucideIcon name="skip-back" color={theme['c-font']} size={size * 0.54} />
    </TouchableOpacity>
  )
}

const NextBtn = ({ size }: { size: number }) => {
  const theme = useTheme()
  const handlePlayNext = () => {
    void playNext()
  }
  return (
    <TouchableOpacity style={{ ...styles.cotrolBtn, width: size, height: size }} activeOpacity={0.5} onPress={handlePlayNext}>
      <LucideIcon name="skip-forward" color={theme['c-font']} size={size * 0.54} />
    </TouchableOpacity>
  )
}

const TogglePlayBtn = ({ size }: { size: number }) => {
  const theme = useTheme()
  const isPlay = useIsPlay()
  return (
    <TouchableOpacity
      style={{ ...styles.playBtn, width: size, height: size, borderRadius: size / 2, backgroundColor: theme['c-accent'] }}
      activeOpacity={0.8}
      onPress={togglePlay}
    >
      <LucideIcon name={isPlay ? 'pause' : 'play'} color="#fff" size={size * (isPlay ? 0.36 : 0.4)} />
    </TouchableOpacity>
  )
}

const MIN_SIZE = 54
const MAX_SIZE = 68

export default () => {
  const winSize = useWindowSize()
  const playSize = useMemo(() => {
    return Math.min(Math.max(winSize.width * 0.16, MIN_SIZE), MAX_SIZE)
  }, [winSize.width])
  const sideSize = useMemo(() => Math.round(playSize * 1.15), [playSize])

  return (
    <View style={styles.container}>
      <PrevBtn size={sideSize} />
      <TogglePlayBtn size={playSize} />
      <NextBtn size={sideSize} />
    </View>
  )
}


const styles = createStyle({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
  },
  cotrolBtn: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  playBtn: {
    marginLeft: 18,
    marginRight: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
