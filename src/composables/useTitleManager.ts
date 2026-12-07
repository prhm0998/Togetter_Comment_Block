import type { TitleStateBase } from '@/composables/useTitleManagerBase'
import getTitle from '@/utils/getTitle'

export function useTitleManager() {
  const { articles, remove, mountButton } = useTitleManagerBase<TitleStateBase>()

  function add(el: HTMLElement) {
    const prev = articles.find(c => c.el === el)
    if (prev) prev.app?.unmount()

    const { title } = getTitle(el)

    const state = reactive<TitleStateBase>({
      el, title,
      prevJudge: undefined,
      app: null,
    })

    articles.push(state)
    state.app = mountButton(el, state)
  }

  return { add, remove }
}
