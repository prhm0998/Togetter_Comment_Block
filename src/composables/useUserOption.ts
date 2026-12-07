import { useStoredValue } from '@prhm0998/shared/composables'
import { applyDefaultProperties, filterProperties } from '@prhm0998/shared/utils'
import { useDebounceFn } from '@vueuse/core'

export interface UserOption {
  enableHideComment: boolean
  enableHideArticle: boolean
  useCommentShowOnHover: boolean
  useArticleShowOnHover: boolean
  useNormalize: boolean
  useCaseInsensitive: boolean
  useTemporaryWordSensitive: boolean
  useWordSensitive: boolean
  useTemporaryMentionSensitive: boolean
  useMentionSensitive: boolean
  useDisableSyncXPost: boolean
}

export type UserOptionEvent =
  | { type: 'toggle', key: keyof UserOption }
  | { type: 'reset' }

const getDefaultUserOption = (): UserOption => ({
  enableHideComment: true,
  enableHideArticle: true,
  useCommentShowOnHover: false,
  useArticleShowOnHover: true,
  useNormalize: true,
  useCaseInsensitive: true,
  useTemporaryWordSensitive: false,
  useWordSensitive: false,
  useTemporaryMentionSensitive: false,
  useMentionSensitive: false,
  useDisableSyncXPost: false,
})
//| { type: 'updateNumber', key: 'useTemporaryFrequencyLimit' | 'useFrequencyLimit', value: number }

export default function () {
  const defaultUserOption = getDefaultUserOption()
  const { state: storedJson } = useStoredValue('local:Option', '{}')
  const memoryCache = ref<UserOption>(defaultUserOption)

  // json to state
  const deserialize = (jsonString: string): UserOption => {
    try {
      const parsed = JSON.parse(jsonString) as Partial<UserOption>
      // 不要なプロパティを削除
      const filterd = filterProperties(parsed, defaultUserOption)
      // jsonにないプロパティはデフォルトから持ってくる
      return applyDefaultProperties(defaultUserOption, filterd)
    }
    catch {
      return getDefaultUserOption()
    }
  }

  // state to json 後はstringifyするだけの状態に加工する
  const serialize = (): UserOption => {
    return memoryCache.value
  }

  // ストアに更新があったらキャッシュも更新する
  const initializeCache = () => memoryCache.value = deserialize(storedJson.value)
  watch(storedJson, (newVal) => memoryCache.value = deserialize(newVal))
  initializeCache()

  const saveToStorage = useDebounceFn(() => {
    storedJson.value = JSON.stringify(serialize())
  }, 100, { maxWait: 1000 })

  const updateUserOption = (event: UserOptionEvent) => {
    const { type } = event
    switch (type) {
      case 'toggle': {
        const { key } = event
        // useTempraryWordSensitive, useWordSensitive の排他制御
        if (key === 'useTemporaryWordSensitive' || key === 'useWordSensitive') {
          if (memoryCache.value.useTemporaryWordSensitive && key === 'useWordSensitive') {
            memoryCache.value.useTemporaryWordSensitive = false
          }
          else if (memoryCache.value.useWordSensitive && key === 'useTemporaryWordSensitive') {
            memoryCache.value.useWordSensitive = false
          }
        }

        // useTempraryMensionSensitive, useMentionSensitive の排他制御
        if (key === 'useTemporaryMentionSensitive' || key === 'useMentionSensitive') {
          if (memoryCache.value.useTemporaryMentionSensitive && key === 'useMentionSensitive') {
            memoryCache.value.useTemporaryMentionSensitive = false
          }
          else if (memoryCache.value.useMentionSensitive && key === 'useTemporaryMentionSensitive') {
            memoryCache.value.useMentionSensitive = false
          }
        }
        memoryCache.value[event.key] = !memoryCache.value[event.key]
        break
      }
      case 'reset':
        resetUserOption()
        break
      default:
        break
    }
    saveToStorage()
  }

  // 設定を初期値にリセットして保存する
  const resetUserOption = () => {
    memoryCache.value = getDefaultUserOption()
    saveToStorage()
  }

  return {
    state: (memoryCache),
    updateUserOption,
  }
}
