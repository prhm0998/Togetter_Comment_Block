// useBaseArticleManager.ts
import { isEqual } from 'ohash'

import IgnoreArticleUi from '@/components/external/IgnoreArticle.vue'
import { useContentScriptContext } from '@/composables/useContentScriptContext'

export interface TitleStateBase {
  el: HTMLElement
  title: string
  prevJudge?: TitleJudgeResult
  app?: ReturnType<typeof createApp> | null
}

export interface TitleJudgeResult {
  ignored: boolean
}

/**
 * T: CommentStateBase / CommentState などを利用可能
 */
export function useTitleManagerBase<T extends {
  el: HTMLElement
  title: string
  prevJudge?: TitleJudgeResult
  app?: ReturnType<typeof createApp> | null
}>() {

  // ========= 共通 state =========
  const articles = reactive<T[]>([]) as T[]
  const hoverHandlers = new WeakMap<
    HTMLElement,
    { onEnter: () => void, onLeave: () => void }
  >()

  const { state: userOption } = useUserOption()
  const { state: ignoreTitle } = useIgnore('local:Title')
  const { isIgnoredWord: isIgnored } = useIgnoreWordsReg(ignoreTitle, userOption)
  const ctx = useContentScriptContext()

  // ========= mount =========

  const mountButton = (el: HTMLElement, state: T) => {
    let appInstance: ReturnType<typeof createApp> | null = null

    const ui = createIntegratedUi(ctx, {
      position: 'inline',
      anchor: el,
      append: 'last',
      onMount: (container) => {
        appInstance = createApp(IgnoreArticleUi, {
          state,
          onClick: () => {
            console.log('onClick')
          },
        })
        appInstance.mount(container)
        return appInstance
      },
      onRemove: (app) => {
        if (app) {
          app.unmount()
        }
      },
    })

    ui.mount()
    return appInstance
  }

  // ========= 判定 =========

  const judgeArticle = (article: T): TitleJudgeResult => {
    const byTitle = isIgnored(article.title)
    return {
      ignored: byTitle,
    }
  }

  const handleSensitiveUpsert = (
  ) => {
    //if (isPermanent) upsertId(id)
    //else if (isTemporary) upsertSessionId(id)
  }

  const articleStyling = (el: HTMLElement, ignored: boolean) => {

    const existing = hoverHandlers.get(el)
    if (existing) {
      el.removeEventListener('mouseover', existing.onEnter)
      el.removeEventListener('mouseout', existing.onLeave)
    }

    // --- 2. ignored ではない場合 → 完全通常表示で終了 ---
    if (!ignored || !userOption.value.enableHideArticle) {
      el.style.opacity = ''
      el.style.display = ''
      return
    }

    // --- 3. ignored かつ enabled = true の場合の処理 ---

    // hover 表示を使う場合
    if (userOption.value.useArticleShowOnHover) {
      el.style.display = ''
      el.style.opacity = '0.05'

      // 新しい hover ハンドラを登録
      const onEnter = () => {
        el.style.opacity = '1'
        el.style.display = ''
      }

      const onLeave = () => {
        el.style.opacity = '0.05'
        el.style.display = ''
      }

      el.addEventListener('mouseover', onEnter)
      el.addEventListener('mouseout', onLeave)
      hoverHandlers.set(el, { onEnter, onLeave })

      return
    }

    // hover 表示を使わない場合（完全非表示）
    el.style.display = 'none'
    el.style.opacity = ''
  }

  const bannedProcess = (article: T, judge: TitleJudgeResult) => {
    const opt = userOption.value
    const { el } = article
    const { ignored } = judge

    const isHidden = opt.enableHideArticle && ignored
    articleStyling(el, isHidden)
  }

  const processArticle = (article: T) => {
    const newJudge = judgeArticle(article)
    if (isEqual(newJudge, article.prevJudge)) return

    bannedProcess(article, newJudge)
    article.prevJudge = newJudge
  }

  // タイトル変更ウォッチ
  watchEffect(() => {
    for (const c of articles) processArticle(c)
  })

  // オプション変更時、prevJudge をリセット
  watch(userOption, () => {
    for (const c of articles) c.prevJudge = undefined
  })

  // ========= 削除処理 =========

  const remove = (el: HTMLElement) => {
    const idx = articles.findIndex(c => c.el === el)
    if (idx === -1) return

    const state = articles[idx]
    state.app?.unmount()
    state.app = null

    articles.splice(idx, 1)
  }

  return {
    articles,
    mountButton,
    judgeArticle,
    processArticle,
    bannedProcess,
    handleSensitiveUpsert,
    articleStyling,
    remove,
  }
}
