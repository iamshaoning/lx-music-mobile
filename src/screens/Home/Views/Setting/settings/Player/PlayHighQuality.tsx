import { memo, useMemo } from 'react'

import { StyleSheet, TouchableOpacity, View } from 'react-native'

import SubTitle from '../../components/SubTitle'
import { useSettingValue } from '@/store/setting/hook'
import { updateSetting } from '@/core/common'
import { useI18n } from '@/lang'
import { useTheme } from '@/store/theme/hook'
import Text from '@/components/common/Text'
import { TRY_QUALITYS_LIST } from '@/core/music/utils'

const QUALITY_LABELS: Partial<Record<LX.Quality, string>> = {
  '128k': '128K',
  '320k': '320K',
  flac: 'FLAC',
  flac24bit: '24BIT',
  '192k': '192K',
  ape: 'APE',
  wav: 'WAV',
}

const useActive = (id: LX.Quality) => {
  const q = useSettingValue('player.playQuality')
  return useMemo(() => q == id, [q, id])
}

const Item = ({ id }: { id: LX.Quality }) => {
  const isActive = useActive(id)
  const theme = useTheme()
  return (
    <TouchableOpacity
      style={{ ...styles.item, backgroundColor: isActive ? theme['c-accent'] : theme['c-button-background'] }}
      activeOpacity={0.7}
      onPress={() => { updateSetting({ 'player.playQuality': id }) }}
    >
      <Text size={12} numberOfLines={1} color={isActive ? '#fff' : theme['c-button-font']}>{QUALITY_LABELS[id] ?? id.toUpperCase()}</Text>
    </TouchableOpacity>
  )
}

export default memo(() => {
  const t = useI18n()
  const playQualityList = useMemo(() => {
    return [...TRY_QUALITYS_LIST, '128k'].reverse() as LX.Quality[]
  }, [])

  return (
    <SubTitle title={t('setting_play_play_quality')} divider>
      <View style={styles.list}>
        {
          playQualityList.map((q) => <Item id={q} key={q} />)
        }
      </View>
    </SubTitle>
  )
})

const styles = StyleSheet.create({
  list: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  item: {
    // 使用内容自适应宽度，避免七个选项在单行内溢出布局
    marginRight: 6,
    marginBottom: 6,
    paddingTop: 7,
    paddingBottom: 7,
    paddingLeft: 11,
    paddingRight: 11,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
