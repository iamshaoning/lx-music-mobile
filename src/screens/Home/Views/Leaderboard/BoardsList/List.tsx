import { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'

import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import Text from '@/components/common/Text'
import { type Position } from './ListMenu'
import { type BoardItem } from '@/store/leaderboard/state'

export interface ListProps {
  onBoundChange: (listId: string) => void
  onShowMenu: (info: { listId: string, name: string, index: number }, position: Position) => void
}
export interface ListType {
  setList: (list: BoardItem[], activeId: string) => void
  hideMenu: () => void
}

const Chip = ({ item, index, active, highlighted, onPress, onShowMenu }: {
  item: BoardItem
  index: number
  active: boolean
  highlighted: boolean
  onPress: () => void
  onShowMenu: (position: Position) => void
}) => {
  const theme = useTheme()
  const chipRef = useRef<TouchableOpacity>(null)

  const handleLongPress = () => {
    chipRef.current?.measure((fx, fy, width, height, px, py) => {
      onShowMenu({ x: Math.ceil(px), y: Math.ceil(py), w: Math.ceil(width), h: Math.ceil(height) })
    })
  }

  return (
    <TouchableOpacity
      ref={chipRef}
      style={{
        ...styles.chip,
        backgroundColor: active || highlighted ? theme['c-accent-soft'] : theme['c-surface-subtle'],
      }}
      onPress={onPress}
      onLongPress={handleLongPress}
      delayLongPress={350}
      activeOpacity={0.7}
    >
      <Text size={13} color={active ? theme['c-accent'] : theme['c-font']} numberOfLines={1}>{item.name}</Text>
    </TouchableOpacity>
  )
}

export default forwardRef<ListType, ListProps>(({ onBoundChange, onShowMenu }, ref) => {
  const [activeId, setActiveId] = useState('')
  const [longPressIndex, setLongPressIndex] = useState(-1)
  const [list, setList] = useState<BoardItem[]>([])

  useImperativeHandle(ref, () => ({
    setList(list, activeId) {
      setList(list)
      setActiveId(activeId)
    },
    hideMenu() {
      setLongPressIndex(-1)
    },
  }), [])

  const handleBoundChange = (item: BoardItem) => {
    setActiveId(item.id)
    onBoundChange(item.id)
  }

  const handleShowMenu = (item: BoardItem, index: number, position: Position) => {
    setLongPressIndex(index)
    onShowMenu({ listId: item.id, name: item.name, index }, position)
  }

  return (
    <ScrollView style={styles.scroll} keyboardShouldPersistTaps={'always'} nestedScrollEnabled contentContainerStyle={styles.content}>
      <View style={styles.chips}>
        {
          list.map((item, index) => (
            <Chip
              key={item.id}
              item={item}
              index={index}
              active={activeId == item.id}
              highlighted={longPressIndex == index}
              onPress={() => { handleBoundChange(item) }}
              onShowMenu={position => { handleShowMenu(item, index, position) }}
            />
          ))
        }
      </View>
    </ScrollView>
  )
})


const styles = createStyle({
  scroll: {
    flexShrink: 1,
  },
  content: {
    padding: 10,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingLeft: 14,
    paddingRight: 14,
    paddingTop: 8,
    paddingBottom: 8,
    borderRadius: 16,
    maxWidth: '100%',
  },
})
