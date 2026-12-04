import { TouchableOpacity } from 'react-native'
import { Icon } from '@/components/common/Icon'
import { createStyle } from '@/utils/tools'
import { useTheme } from '@/store/theme/hook'
import Text from '@/components/common/Text'

export const BTN_ICON_SIZE = 22

export default ({ icon, label, color, onPress, onLongPress }: {
  icon: string
  label?: string
  color?: string
  onPress: () => void
  onLongPress?: () => void
}) => {
  const theme = useTheme()
  return (
    <TouchableOpacity style={styles.cotrolBtn} activeOpacity={0.6} onPress={onPress} onLongPress={onLongPress}>
      <Icon name={icon} color={color ?? theme['c-font']} size={BTN_ICON_SIZE} />
      {label ? <Text style={styles.label} size={10} color={theme['c-text-secondary']} numberOfLines={1}>{label}</Text> : null}
    </TouchableOpacity>
  )
}

const styles = createStyle({
  cotrolBtn: {
    flexGrow: 1,
    flexShrink: 1,
    paddingVertical: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    marginTop: 4,
    textAlign: 'center',
  },
})
