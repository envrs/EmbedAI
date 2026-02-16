import { getHostComponent, type HybridRef } from 'react-native-nitro-modules'
import EmbedaiCellViewConfig from '../nitrogen/generated/shared/json/EmbedaiCellViewConfig.json'
import type { EmbedaiCellViewProps } from './views/embedai.nitro'
import { useRef } from 'react'
import type { EmbedaiRef } from './embedai'
export * from './fade-in'

export { Embedai, type EmbedaiRef } from './embedai'
export { EmbedaiFooter } from './footer'
export { useContentInsetHandler } from './hooks/useContentInsetHandler'
export type { EmbedaiContentInsets } from './views/embedai.nitro'

export const EmbedaiCell = getHostComponent<EmbedaiCellViewProps, {}>(
  'EmbedaiCellView',
  () => EmbedaiCellViewConfig
)

export type EmbedaiCellViewRef = HybridRef<EmbedaiCellViewProps, {}>

export function useEmbedaiRef() {
  return useRef<EmbedaiRef | null>(null)
}
