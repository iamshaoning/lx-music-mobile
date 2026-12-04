import { useEffect, useMemo, useState } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { createStyle } from '@/utils/tools'
import { type SearchType } from '@/store/search/state'
import { useI18n } from '@/lang'
import Text from '@/components/common/Text'
import { useTheme } from '@/store/theme/hook'
import { getSearchSetting } from '@/utils/data'

const SEARCH_TYPE_LIST = [
  'music',
  'songlist',
] as const

export default () => {
  const t = useI18n()
  const theme = useTheme()
  const [type, setType] = useState<SearchType>('music')

  useEffect(() => {
    void getSearchSetting().then(info => {
      setType(info.type)
    })
  }, [])

  const list = useMemo(() => {
    return SEARCH_TYPE_LIST.map(type => ({ label: t(`search_type_${type}`), id: type }))
  }, [t])

  const handleTypeChange = (nextType: SearchType) => {
    if (nextType == type) return
    setType(nextType)
    global.app_event.searchTypeChanged(nextType)
  }

  return (
    <View style={{ ...styles.container, backgroundColor: theme['c-surface-subtle'] }}>
      {
        list.map(item => {
          const active = type == item.id
          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.7}
              style={{ ...styles.item, backgroundColor: active ? theme['c-accent-soft'] : 'transparent' }}
              onPress={() => { handleTypeChange(item.id) }}
            >
              <Text
                size={12}
                numberOfLines={1}
                color={active ? theme['c-accent'] : theme['c-text-secondary']}
                style={active ? styles.itemTextActive : undefined}
              >{item.label}</Text>
            </TouchableOpacity>
          )
        })
      }
    </View>
  )
}

const styles = createStyle({
  container: {
    flexGrow: 0,
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    height: 36,
    borderRadius: 10,
    padding: 3,
  },
  item: {
    height: 30,
    paddingLeft: 9,
    paddingRight: 9,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemTextActive: {
    fontWeight: '600',
  },
})
