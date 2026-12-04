import { View } from 'react-native'
import { useNavActiveId, useStatusbarHeight } from '@/store/common/hook'
import { useI18n } from '@/lang'
import { createStyle } from '@/utils/tools'
import Text from '@/components/common/Text'
import StatusBar from '@/components/common/StatusBar'
import { scaleSizeH } from '@/utils/pixelRatio'
import { HEADER_HEIGHT } from '@/config/constant'

const Header = () => {
  const id = useNavActiveId()
  const t = useI18n()
  const statusBarHeight = useStatusbarHeight()

  return (
    <>
      <StatusBar />
      <View style={{
        ...styles.container,
        height: scaleSizeH(HEADER_HEIGHT) + 12 + statusBarHeight,
        paddingTop: statusBarHeight,
      }}>
        <Text style={styles.title} size={22} numberOfLines={1}>{t(id)}</Text>
      </View>
    </>
  )
}

const styles = createStyle({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 16,
    paddingRight: 16,
    zIndex: 10,
  },
  title: {
    flexGrow: 1,
    flexShrink: 1,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
})

export default Header
