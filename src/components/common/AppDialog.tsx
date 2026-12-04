import { useEffect, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'

import Dialog, { type DialogType } from './Dialog'
import Button from './Button'
import Text from './Text'
import { useTheme } from '@/store/theme/hook'
import { createStyle } from '@/utils/tools'
import { finishAppDialog, subscribeAppDialog, type AppDialogOptions } from '@/utils/appDialog'

export default () => {
  const [opts, setOpts] = useState<AppDialogOptions | null>(null)
  const dialogRef = useRef<DialogType>(null)
  const theme = useTheme()

  useEffect(() => subscribeAppDialog(setOpts), [])

  useEffect(() => {
    if (!opts) return
    requestAnimationFrame(() => {
      dialogRef.current?.setVisible(true)
    })
  }, [opts])

  if (!opts) return null

  const isVertical = opts.buttons.length > 2

  return (
    <Dialog
      ref={dialogRef}
      title={opts.title}
      onHide={() => { finishAppDialog() }}
      bgHide={opts.bgClose !== false}
      keyHide={opts.bgClose !== false}
    >
      <ScrollView style={styles.messageBox} contentContainerStyle={styles.messageContent}>
        <Text size={14} style={styles.message}>{opts.message}</Text>
      </ScrollView>
      <View style={{ ...styles.btns, ...(isVertical ? styles.btnsVertical : null) }}>
        {
          opts.buttons.map(btn => (
            <Button
              key={btn.value}
              style={{
                ...styles.btn,
                ...(isVertical ? styles.btnVertical : styles.btnRow),
                backgroundColor: btn.primary ? theme['c-accent'] : theme['c-button-background'],
              }}
              onPress={() => { finishAppDialog(btn.value) }}
            >
              <Text size={14} color={btn.primary ? '#fff' : theme['c-button-font']}>{btn.text}</Text>
            </Button>
          ))
        }
      </View>
    </Dialog>
  )
}


const styles = createStyle({
  messageBox: {
    flexGrow: 0,
    flexShrink: 1,
    maxHeight: 320,
  },
  messageContent: {
    paddingLeft: 16,
    paddingRight: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },
  message: {
    lineHeight: 21,
  },
  btns: {
    flexDirection: 'row',
    paddingLeft: 8,
    paddingRight: 8,
    paddingBottom: 10,
    paddingTop: 4,
  },
  btnsVertical: {
    flexDirection: 'column',
  },
  btn: {
    paddingTop: 11,
    paddingBottom: 11,
    paddingLeft: 8,
    paddingRight: 8,
    alignItems: 'center',
    borderRadius: 10,
  },
  btnRow: {
    flex: 1,
    marginLeft: 4,
    marginRight: 4,
  },
  btnVertical: {
    width: '100%',
    marginTop: 4,
    marginBottom: 4,
  },
})
