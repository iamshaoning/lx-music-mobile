import { forwardRef, useImperativeHandle, useRef } from 'react'
import { TouchableOpacity, View } from 'react-native'
import { Icon } from '@/components/common/Icon'
import { useTheme } from '@/store/theme/hook'

// import { useGetter, useDispatch } from '@/store'
// import Tag from './Tag'
// import OpenList from './OpenList'
import { createStyle } from '@/utils/tools'
// import { BorderWidths } from '@/theme'
import SourceSelector, {
  type SourceSelectorType,
} from './SourceSelector'
// import { BorderWidths } from '@/theme'
import ActiveListName, { type ActiveListNameType } from './ActiveListName'

export interface HeaderBarProps {
  onShowBound: () => void
  onSourceChange: (source: LX.OnlineSource) => void
}

export interface HeaderBarType {
  setBound: (source: LX.OnlineSource, id: string, name: string) => void
}


export default forwardRef<HeaderBarType, HeaderBarProps>(({ onShowBound, onSourceChange }, ref) => {
  const activeListNameRef = useRef<ActiveListNameType>(null)
  const sourceSelectorRef = useRef<SourceSelectorType>(null)
  const theme = useTheme()

  useImperativeHandle(ref, () => ({
    setBound(source, id, name) {
      sourceSelectorRef.current?.setSource(source)
      activeListNameRef.current?.setBound(id, name)
    },
  }), [])


  return (
    <View style={styles.currentList}>
      <TouchableOpacity style={styles.backBtn} onPress={() => { global.app_event.exploreReset() }} hitSlop={{ top: 8, bottom: 8, left: 4, right: 4 }}>
        <Icon name="chevron-left" size={22} color={theme['c-font']} />
      </TouchableOpacity>
      <SourceSelector ref={sourceSelectorRef} onSourceChange={onSourceChange} />
      <ActiveListName ref={activeListNameRef} onShowBound={onShowBound} />
    </View>
  )
})

const styles = createStyle({
  currentList: {
    flexDirection: 'row',
    height: 52,
    alignItems: 'center',
    paddingLeft: 4,
    zIndex: 2,
    // paddingRight: 10,
  },
  selector: {
    width: 86,
  },
  backBtn: {
    height: '100%',
    paddingLeft: 10,
    paddingRight: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
