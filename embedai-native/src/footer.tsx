import { getHostComponent } from 'react-native-nitro-modules'
import EmbedaiComposerConfig from '../nitrogen/generated/shared/json/EmbedaiComposerConfig.json'
import type { EmbedaiComposerProps } from './views/embedai.nitro'
import { StyleSheet } from 'react-native'

const EmbedaiFooterInternal = getHostComponent<EmbedaiComposerProps, {}>(
  'EmbedaiComposer',
  () => EmbedaiComposerConfig
)

export function EmbedaiFooter(
  props: React.ComponentProps<typeof EmbedaiFooterInternal>
) {
  if (__DEV__) {
    const flat = StyleSheet.flatten(props.style)
    const broken = Object.keys({
      paddingBottom: flat.paddingBottom,
      padding: flat.padding,
    }).filter((key) => flat[key as keyof typeof flat] !== undefined)

    if (broken.length) {
      console.error(
        `<EmbedaiFooter /> You used ${broken.join(
          ', '
        )} in the style prop. Vertical padding is not supported on EmbedaiFooter directly. Please apply it to a child view instead.`
      )
    }
  }
  return <EmbedaiFooterInternal {...props} />
}
