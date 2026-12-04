import { View } from 'react-native'

import Progress from '@/components/player/Progress'
import { useProgress } from '@/store/player/hook'
import { createStyle } from '@/utils/tools'
import { useBufferProgress } from '@/plugins/player'

const BAR_HEIGHT = 3

export default ({ autoUpdate }: { autoUpdate: boolean }) => {
  const { progress, maxPlayTime } = useProgress(autoUpdate)
  const buffered = useBufferProgress()

  return (
    <View style={styles.container}>
      <View style={styles.progress}>
        <Progress progress={progress} duration={maxPlayTime} buffered={buffered} barHeight={BAR_HEIGHT} />
      </View>
    </View>
  )
}


const styles = createStyle({
  container: {
    width: '100%',
    paddingTop: 2,
    // 两头留出空间，避开卡片左右下角的圆角
    paddingLeft: 8,
    paddingRight: 8,
  },
  progress: {
    height: 16,
    justifyContent: 'center',
  },
})
