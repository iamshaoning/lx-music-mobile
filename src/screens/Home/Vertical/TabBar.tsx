import { memo, useMemo } from 'react'
import { TouchableOpacity, View } from 'react-native'

import { useTheme } from '@/store/theme/hook'
import { useNavActiveId } from '@/store/common/hook'
import { useI18n } from '@/lang'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import { NAV_MENUS } from '@/config/constant'
import { setNavActiveId } from '@/core/common'
import { createStyle } from '@/utils/tools'
import { BorderWidths } from '@/theme'
import { useKeyboard } from '@/utils/hooks'

const TAB_BAR_HEIGHT = 54

type NavId = (typeof NAV_MENUS)[number]['id']

const TabItem = memo(({ id, icon, active }: { id: NavId, icon: string, active: boolean }) => {
  const theme = useTheme()
  const t = useI18n()
  const color = active ? theme['c-accent'] : theme['c-text-tertiary']

  return (
    <TouchableOpacity
      style={styles.tab}
      activeOpacity={0.6}
      onPress={() => {
        if (active) {
          // 已在探索页时，再次点击返回搜索视图
          if (id == 'nav_search') global.app_event.exploreReset()
        } else setNavActiveId(id)
      }}
    >
      <View style={styles.iconWrap}>
        <Icon name={icon} color={color} size={22} />
      </View>
      <Text style={styles.label} size={10} color={color} numberOfLines={1}>{t(id)}</Text>
    </TouchableOpacity>
  )
})

export default memo(() => {
  const activeId = useNavActiveId()
  const theme = useTheme()
  const { keyboardShown } = useKeyboard()

  const tabs = useMemo(() => NAV_MENUS.map(menu => (
    <TabItem key={menu.id} id={menu.id} icon={menu.icon} active={menu.id === activeId} />
  )), [activeId])

  if (keyboardShown) return null

  return (
    <View style={{ ...styles.container, backgroundColor: theme['c-surface'], borderTopColor: theme['c-separator'] }}>
      {tabs}
    </View>
  )
})

const styles = createStyle({
  container: {
    height: TAB_BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'stretch',
    borderTopWidth: BorderWidths.normal,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 7,
    paddingBottom: 5,
  },
  label: {
    marginTop: 3,
    textAlign: 'center',
  },
  iconWrap: {
    width: 36,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
})
