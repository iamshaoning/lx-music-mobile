import { useRef, useImperativeHandle, forwardRef } from 'react'
import { Pressable, type PressableProps, type View, type ViewProps } from 'react-native'


export interface BtnProps extends PressableProps {
  ripple?: PressableProps['android_ripple']
  style?: ViewProps['style']
  onChangeText?: (value: string) => void
  onClearText?: () => void
  children: React.ReactNode
}


export interface BtnType {
  measure: (callback: (x: number, y: number, width: number, height: number, pageX: number, pageY: number) => void) => void
}

export default forwardRef<BtnType, BtnProps>(({ ripple, disabled, children, style, ...props }, ref) => {
  const btnRef = useRef<View>(null)

  useImperativeHandle(ref, () => ({
    measure(callback) {
      btnRef.current?.measure(callback)
    },
  }))

  return (
    <Pressable
      android_ripple={ripple}
      disabled={disabled}
      // 使用整体透明度作为按压反馈，避免安卓水波纹在矩形按钮上形成突兀的方块
      style={({ pressed }) => [
        { opacity: disabled ? 0.3 : pressed ? 0.6 : 1 },
        style,
      ]}
      {...props}
      ref={btnRef}
    >
      {children}
    </Pressable>
  )
})
