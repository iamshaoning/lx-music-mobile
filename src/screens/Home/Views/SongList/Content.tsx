import { getSongListSetting, saveSongListSetting } from '@/utils/data'
import { useCallback, useEffect, useRef, useState } from 'react'
import { StyleSheet, View } from 'react-native'
import { useBackHandler } from '@/utils/hooks/useBackHandler'
import commonState from '@/store/common/state'

// import List from './List/List'
import HeaderBar, { type HeaderBarProps, type HeaderBarType } from './HeaderBar'
import songlistState, { type InitState, type SortInfo, type Source } from '@/store/songlist/state'
import List, { type ListType } from './List'
import TagList from './TagList'
import DropdownPanel from '@/components/common/DropdownPanel'


interface SonglistInfo {
  source: InitState['sources'][number]
  sortId: SortInfo['id']
  tagId: string
}

export default () => {
  const headerBarRef = useRef<HeaderBarType>(null)
  const listRef = useRef<ListType>(null)
  const songlistInfo = useRef<SonglistInfo>({ source: 'kw', sortId: '5', tagId: '' })
  const [tagPanelVisible, setTagPanelVisible] = useState(false)
  const [tagInfo, setTagInfo] = useState<{ source: Source, activeId: string }>({ source: 'kw', activeId: '' })

  useEffect(() => {
    void getSongListSetting().then(info => {
      songlistInfo.current.source = info.source
      songlistInfo.current.sortId = info.sortId
      songlistInfo.current.tagId = info.tagId
      setTagInfo({ source: info.source, activeId: info.tagId })
      headerBarRef.current?.setSource(info.source, info.sortId, info.tagName, info.tagId)
      listRef.current?.loadList(info.source, info.sortId, info.tagId)
    })
  }, [])

  const handleSortChange: HeaderBarProps['onSortChange'] = (id) => {
    songlistInfo.current.sortId = id
    void saveSongListSetting({ sortId: id })
    listRef.current?.loadList(songlistInfo.current.source, id, songlistInfo.current.tagId)
  }

  const handleTagChange: HeaderBarProps['onTagChange'] = (name, id) => {
    songlistInfo.current.tagId = id
    setTagInfo(info => ({ ...info, activeId: id }))
    setTagPanelVisible(false)
    void saveSongListSetting({ tagName: name, tagId: id })
    listRef.current?.loadList(songlistInfo.current.source, songlistInfo.current.sortId, id)
  }

  const handleSourceChange: HeaderBarProps['onSourceChange'] = (source) => {
    songlistInfo.current.source = source
    songlistInfo.current.tagId = ''
    songlistInfo.current.sortId = songlistState.sortList[source]![0].id
    setTagInfo({ source, activeId: '' })
    void saveSongListSetting({ sortId: songlistInfo.current.sortId, source, tagId: '', tagName: '' })
    headerBarRef.current?.setSource(source, songlistInfo.current.sortId, '', songlistInfo.current.tagId)
    listRef.current?.loadList(source, songlistInfo.current.sortId, songlistInfo.current.tagId)
  }

  useBackHandler(useCallback(() => {
    if (commonState.navActiveId != 'nav_search' || !tagPanelVisible) return false
    setTagPanelVisible(false)
    return true
  }, [tagPanelVisible]))

  const handleTagListChange = (name: string, id: string) => {
    // 关闭分类面板，并通知顶部按钮更新当前分类名称
    setTagPanelVisible(false)
    global.app_event.songlistTagInfoChange(name, id)
  }

  return (
    <View style={styles.container}>
      <HeaderBar
        ref={headerBarRef}
        onSortChange={handleSortChange}
        onTagChange={handleTagChange}
        onShowTagList={() => { setTagPanelVisible(visible => !visible) }}
        onSourceChange={handleSourceChange}
      />
      <List ref={listRef} />
      <DropdownPanel visible={tagPanelVisible} top={52} height='70%' onClose={() => { setTagPanelVisible(false) }}>
        <TagList source={tagInfo.source} activeId={tagInfo.activeId} onTagChange={handleTagListChange} />
      </DropdownPanel>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    flex: 1,
  },
})
