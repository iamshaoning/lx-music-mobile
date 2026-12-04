import { useEffect, useRef, useState } from 'react'
import { ScrollView, TouchableOpacity, View, type LayoutChangeEvent } from 'react-native'
import { getData, removeData, saveData } from '@/plugins/storage'

import { useActiveListId, useListFetching, useMyList } from '@/store/list/hook'
import { setActiveList } from '@/core/list'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import { Icon } from '@/components/common/Icon'
import Text from '@/components/common/Text'
import Loading from '@/components/common/Loading'
import { PLAYER_BAR_BOTTOM_INSET, storageDataPrefix } from '@/config/constant'
import MusicList from './MusicList'
import ListMenu, { type ListMenuType, type Position } from './MyList/ListMenu'
import ListNameEdit, { type ListNameEditType } from './MyList/ListNameEdit'
import ListMusicSort, { type ListMusicSortType } from './MyList/ListMusicSort'
import DuplicateMusic, { type DuplicateMusicType } from './MyList/DuplicateMusic'
import ListImportExport, { type ListImportExportType } from './MyList/ListImportExport'
import { handleRemove, handleSync } from './MyList/listAction'

const ROW_HEIGHT = 48
// 与设置页保持一致的底部避让高度
const BOTTOM_INSET = PLAYER_BAR_BOTTOM_INSET + 24

const ListRow = ({ item, index, expanded, active, onToggle, onShowMenu }: {
  item: LX.List.MyListInfo
  index: number
  expanded: boolean
  active: boolean
  onToggle: () => void
  onShowMenu: (item: LX.List.MyListInfo, index: number, position: Position) => void
}) => {
  const theme = useTheme()
  const fetching = useListFetching(item.id)
  const moreRef = useRef<TouchableOpacity>(null)

  const handleMenu = () => {
    moreRef.current?.measure((fx, fy, width, height, px, py) => {
      onShowMenu(item, index, { x: Math.ceil(px), y: Math.ceil(py), w: Math.ceil(width), h: Math.ceil(height) })
    })
  }

  return (
    <View style={{ ...styles.row, backgroundColor: expanded ? theme['c-accent-soft'] : 'transparent', borderBottomColor: theme['c-separator'] }}>
      <TouchableOpacity style={styles.rowMain} onPress={onToggle} activeOpacity={0.7}>
        <Icon
          name="chevron-right"
          size={13}
          color={theme['c-text-tertiary']}
          style={{ transform: [{ rotate: expanded ? '90deg' : '0deg' }] }}
        />
        {fetching ? <Loading color={theme['c-text-tertiary']} style={styles.loading} /> : null}
        <Text
          numberOfLines={1}
          style={[styles.name, expanded || active ? styles.nameActive : null]}
          color={expanded || active ? theme['c-accent'] : theme['c-font']}
          size={15}
        >{item.name}</Text>
      </TouchableOpacity>
      <TouchableOpacity ref={moreRef} style={styles.more} onPress={handleMenu} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
        <Icon name="dots-vertical" size={14} color={theme['c-text-tertiary']} />
      </TouchableOpacity>
    </View>
  )
}

export default () => {
  const theme = useTheme()
  const lists = useMyList()
  const activeListId = useActiveListId()
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [pageHeight, setPageHeight] = useState(0)
  const [contentHeight, setContentHeight] = useState(0)
  const listMenuRef = useRef<ListMenuType>(null)
  const listNameEditRef = useRef<ListNameEditType>(null)
  const listMusicSortRef = useRef<ListMusicSortType>(null)
  const duplicateMusicRef = useRef<DuplicateMusicType>(null)
  const listImportExportRef = useRef<ListImportExportType>(null)

  // 恢复上次展开的列表
  useEffect(() => {
    void getData(storageDataPrefix.myListExpandedId).then(id => {
      if (typeof id != 'string' || !id) return
      // 列表可能已被删除，恢复前做一次有效性校验
      if (!lists.some(list => list.id == id)) {
        void removeData(storageDataPrefix.myListExpandedId)
        return
      }
      setExpandedId(id)
      setActiveList(id)
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleToggle = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null)
      void removeData(storageDataPrefix.myListExpandedId)
      return
    }
    if (id != activeListId) setActiveList(id)
    setContentHeight(0)
    setExpandedId(id)
    void saveData(storageDataPrefix.myListExpandedId, id)
  }

  const handleLayout = (e: LayoutChangeEvent) => {
    setPageHeight(e.nativeEvent.layout.height)
  }

  // 展开区域最大到播放栏避让线；内容超出时内部滚动（列表本身做窗口化渲染）
  const maxExpandedHeight = Math.max(200, pageHeight - BOTTOM_INSET - ROW_HEIGHT)
  const expandedHeight = contentHeight ? Math.min(contentHeight, maxExpandedHeight) : maxExpandedHeight

  const handleShowMenu = (listInfo: LX.List.MyListInfo, index: number, position: Position) => {
    listMenuRef.current?.show({ listInfo, index }, position)
  }

  return (
    <View style={styles.container} onLayout={handleLayout}>
      <ScrollView keyboardShouldPersistTaps={'always'} nestedScrollEnabled contentContainerStyle={{ paddingBottom: BOTTOM_INSET }}>
        {
          lists.map((item, index) => (
            <View key={item.id}>
              <ListRow
                item={item}
                index={index}
                expanded={expandedId === item.id}
                active={activeListId === item.id}
                onToggle={() => { handleToggle(item.id) }}
                onShowMenu={handleShowMenu}
              />
              {
                expandedId === item.id
                  ? <View style={{ ...styles.songs, height: expandedHeight, borderBottomColor: theme['c-separator'] }}>
                      <MusicList
                        hideHeader
                        noBottomInset
                        disableAutoScroll
                        onContentSizeChange={(w, h) => { setContentHeight(h) }}
                      />
                    </View>
                  : null
              }
            </View>
          ))
        }
      </ScrollView>
      <ListMenu
        ref={listMenuRef}
        onNew={index => listNameEditRef.current?.showCreate(index)}
        onRename={info => listNameEditRef.current?.show(info)}
        onSort={info => listMusicSortRef.current?.show(info)}
        onDuplicateMusic={info => duplicateMusicRef.current?.show(info)}
        onImport={(info, index) => listImportExportRef.current?.import(info, index)}
        onExport={(info, index) => listImportExportRef.current?.export(info, index)}
        onRemove={info => { handleRemove(info) }}
        onSync={info => { handleSync(info) }}
        onSelectLocalFile={(info, index) => listImportExportRef.current?.selectFile(info, index)}
      />
      <ListNameEdit ref={listNameEditRef} />
      <ListMusicSort ref={listMusicSortRef} />
      <DuplicateMusic ref={duplicateMusicRef} />
      <ListImportExport ref={listImportExportRef} />
    </View>
  )
}

const styles = createStyle({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 48,
    paddingLeft: 16,
    paddingRight: 4,
    borderBottomWidth: 1,
  },
  rowMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
  },
  loading: {
    marginLeft: 6,
  },
  name: {
    flex: 1,
    paddingLeft: 8,
    paddingRight: 8,
  },
  nameActive: {
    fontWeight: '600',
  },
  more: {
    width: 40,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  songs: {
    borderBottomWidth: 1,
  },
})
