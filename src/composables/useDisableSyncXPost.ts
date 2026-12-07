import { waitElement } from '@1natsu/wait-element'
import { sleep } from '@prhm0998/shared/utils'

export default function useDisableSyncXPost() {

  const { state } = useUserOption()
  const useDisableSyncXPost = computed(() => state.value.useDisableSyncXPost)

  const findSyncXPost = () => {
    return waitElement<HTMLInputElement>('input.e1kofhiq5')
  }

  /**
   * inputの捕捉自体は一瞬で終了するが、しばらく待ってからcheckedを変更しないとサイト側で書き換えられてしまうので3秒ほど待つ
   */
  onMounted(async () => {
    const syncXPostInput = await findSyncXPost()
    await sleep(3000)
    if (useDisableSyncXPost.value) syncXPostInput.checked = !syncXPostInput.checked
  })
}