import { Image, type ImageStyle, type StyleProp } from 'react-native'

const icons = {
  play: require('@/resources/images/lucide/play.png'),
  pause: require('@/resources/images/lucide/pause.png'),
  'skip-back': require('@/resources/images/lucide/skip-back.png'),
  'skip-forward': require('@/resources/images/lucide/skip-forward.png'),
  disc: require('@/resources/images/lucide/disc.png'),
} as const

export type LucideIconName = keyof typeof icons

export default ({ name, size = 22, color = '#fff', style }: {
  name: LucideIconName
  size?: number
  color?: string
  style?: StyleProp<ImageStyle>
}) => {
  return (
    <Image
      source={icons[name]}
      fadeDuration={0}
      resizeMode="contain"
      style={[{ width: size, height: size }, { tintColor: color }, style]}
    />
  )
}
