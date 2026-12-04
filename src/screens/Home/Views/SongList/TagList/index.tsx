import { useEffect, useRef } from 'react'

import { type Source } from '@/store/songlist/state'
import List, { type ListProps, type ListType } from './List'


export default ({ source, activeId, onTagChange }: {
  source: Source
  activeId: string
  onTagChange: ListProps['onTagChange']
}) => {
  const listRef = useRef<ListType>(null)

  useEffect(() => {
    listRef.current?.loadTag(source, activeId)
  }, [source, activeId])

  return <List ref={listRef} onTagChange={onTagChange} />
}
