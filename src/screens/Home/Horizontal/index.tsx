import { View } from 'react-native'
import Aside from './Aside'
import PlayerBar from '@/components/player/PlayerBar'
import StatusBar from '@/components/common/StatusBar'
import Header from './Header'
import Main from './Main'
import { createStyle } from '@/utils/tools'

const styles = createStyle({
  container: {
    flex: 1,
    flexDirection: 'row',
  },
  content: {
    flex: 1,
    overflow: 'hidden',
  },
  body: {
    flex: 1,
  },
  playerBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
})

export default () => {
  return (
    <>
      <StatusBar />
      <View style={styles.container}>
        <View style={styles.content}>
          <Header />
          <View style={styles.body}>
            <Main />
            {/* 与竖屏一致，播放栏悬浮在内容上方 */}
            <View style={styles.playerBar} pointerEvents="box-none">
              <PlayerBar isHome />
            </View>
          </View>
        </View>
        <Aside />
      </View>
    </>
  )
}
