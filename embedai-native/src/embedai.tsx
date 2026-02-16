import {
  callback,
  getHostComponent,
  type HybridRef,
} from 'react-native-nitro-modules'
import EmbedaiConfig from '../nitrogen/generated/shared/json/EmbedaiConfig.json'
import type { EmbedaiProps, EmbedaiMethods, EmbedaiContentInsets } from './views/embedai.nitro'
import { forwardRef, type ComponentProps } from 'react'
import Animated from 'react-native-reanimated'

export type EmbedaiRef = HybridRef<EmbedaiProps, EmbedaiMethods>

const EmbedaiInternal = Animated.createAnimatedComponent(getHostComponent<EmbedaiProps, EmbedaiMethods>(
  'Embedai',
  () => EmbedaiConfig
))

// User-facing props type that accepts regular functions (not wrapped callbacks)
type EmbedaiComponentProps = Omit<
  ComponentProps<typeof EmbedaiInternal>,
  'onWillApplyContentInsets' | 'onScrolledNearEndChange' | 'hybridRef'
> & {
  onWillApplyContentInsets?: (insets: EmbedaiContentInsets) => void
  onScrolledNearEndChange?: (isNearEnd: boolean) => void
}

export const Embedai = forwardRef<EmbedaiRef, EmbedaiComponentProps>(
  function Embedai(props, ref) {
    return (
      <EmbedaiInternal
        {...props}
        scrollOnFooterSizeUpdate={
          props.scrollOnFooterSizeUpdate ?? {
            enabled: true,
            scrolledToEndThreshold: 100,
            animated: false,
          }
        }
        // Wrap onWillApplyContentInsets with callback() if provided
        onWillApplyContentInsets={
          props.onWillApplyContentInsets
            ? callback(props.onWillApplyContentInsets)
            : undefined
        }
        // Wrap onScrolledNearEndChange with callback() if provided
        onScrolledNearEndChange={
          props.onScrolledNearEndChange
            ? callback(props.onScrolledNearEndChange)
            : undefined
        }
        hybridRef={
          ref
            ? callback((r) => {
              if (typeof ref === 'function') {
                ref(r)
              } else {
                ref.current = r
              }
            })
            : undefined
        }
      />
    )
  }
)
