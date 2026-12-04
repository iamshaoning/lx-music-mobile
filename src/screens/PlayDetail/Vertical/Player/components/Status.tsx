// import { useLrcPlay } from '@/plugins/lyric'
import { useStatusText } from '@/store/player/hook'
import { createStyle } from '@/utils/tools'
import Text from '@/components/common/Text'


export default ({ size = 13 }: { size?: number }) => {
  // const { text } = useLrcPlay()
  const statusText = useStatusText()
  // console.log('render status')

  return <Text style={styles.text} numberOfLines={1} size={size}>{statusText}</Text>
}

const styles = createStyle({
  text: {
    textAlign: 'center',
  },
})
