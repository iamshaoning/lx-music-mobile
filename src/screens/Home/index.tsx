import { useEffect } from 'react'
import { useWindowSize } from '@/utils/hooks'
import { isHorizontalMode as isLandscape } from '@/utils/tools'
import PageContent from '@/components/PageContent'
import { setComponentId } from '@/core/common'
import { COMPONENT_IDS } from '@/config/constant'
import Vertical from './Vertical'
import Horizontal from './Horizontal'
import { navigations } from '@/navigation'
import settingState from '@/store/setting/state'

// 平板（最小边 >= 600dp）或横屏时使用右侧导航栏，手机竖屏使用底栏
const useSideNavMode = () => {
  const { width, height } = useWindowSize()
  return Math.min(width, height) >= 600 || isLandscape(width, height)
}

interface Props {
  componentId: string
}


export default ({ componentId }: Props) => {
  const isSideNavMode = useSideNavMode()
  useEffect(() => {
    setComponentId(COMPONENT_IDS.home, componentId)
    // eslint-disable-next-line react-hooks/exhaustive-deps

    if (settingState.setting['player.startupPushPlayDetailScreen']) {
      navigations.pushPlayDetailScreen(componentId, true)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <PageContent>
      {
        isSideNavMode
          ? <Horizontal />
          : <Vertical />
      }
    </PageContent>
  )
}
