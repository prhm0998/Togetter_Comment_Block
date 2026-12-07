import type { waitElement } from '@1natsu/wait-element'
import { handleElementRemoval, watchElementRemoval, type WaitElementCycleCallbacks } from '@prhm0998/shared/utils'

/**
 * 指定したセレクターに一致するすべての要素を監視し、
 * 発見・削除時にそれぞれコールバックを実行する。
 *
 * @returns 再探索用関数
 */
export function waitElementsCycle<
  Result extends Element = Element,
  QuerySelectorResult extends Element | null = Element | null
>(
  callbacks: WaitElementCycleCallbacks<Result>,
  ...args: Parameters<typeof waitElement<Result, QuerySelectorResult>>
) {
  const [selector, options] = args

  // 監視対象のルート
  const root = (options as { target?: ParentNode } | undefined)?.target
    ?? document.documentElement

  // 処理済み要素と監視停止関数を管理
  const elements = new Map<Element, () => void>()

  // 要素の発見処理
  const handleFound = (el: Element) => {
    // すでに処理済みならスキップ
    if (elements.has(el)) return

    const result = el as Result

    // 削除監視
    const stopWatcher = watchElementRemoval(el, async () => {
      // 管理対象から除外
      elements.delete(el)

      await handleElementRemoval(
        result, stopWatcher, callbacks.onRemove
      )
    }) ?? (() => { })

    elements.set(el, stopWatcher)

    // 発見時コールバック
    void callbacks.onFound?.(result)
  }

  // 現在存在する要素を探索
  const scan = () => {
    root.querySelectorAll(selector).forEach(handleFound)
  }

  // DOMの変更を監視
  const observer = new MutationObserver(() => {
    scan()
  })

  observer.observe(root as Node, {
    childList: true,
    subtree: true,
  })

  // 即時探索
  scan()

  // 呼び出し側でも再探索できるようにする
  return {
    restart: scan,
  }
}
