import { View } from 'react-native'

import Header from './Header'
import Main from './Main'
import TabBar from './TabBar'
import PlayerBar from '@/components/player/PlayerBar'
import { createStyle } from '@/utils/tools'

const Content = () => {
  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.body}>
        <Main />
        {/* 播放栏悬浮在页面内容上方，内容可在其背后滚动显示 */}
        <View style={styles.playerBar} pointerEvents="box-none">
          <PlayerBar isHome />
        </View>
      </View>
      <TabBar />
    </View>
  )
}

const styles = createStyle({
  container: {
    flex: 1,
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

export default Content
