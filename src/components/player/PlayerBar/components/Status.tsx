import { useLrcPlay } from '@/plugins/lyric'
import { useIsPlay, useStatusText, usePlayerMusicInfo } from '@/store/player/hook'
import { useI18n } from '@/lang'
import Text from '@/components/common/Text'


export default ({ autoUpdate, size = 12 }: { autoUpdate: boolean, size?: number }) => {
  const { text } = useLrcPlay(autoUpdate)
  const statusText = useStatusText()
  const isPlay = useIsPlay()
  const musicInfo = usePlayerMusicInfo()
  const t = useI18n()
  // console.log('render status')

  const status = musicInfo.id ? (isPlay ? text : statusText) : t('player_bar_no_lyric')

  return <Text numberOfLines={1} size={size}>{status}</Text>
}
