export function useTitleWatch() {
  const { add, remove } = useTitleManager()

  waitElementsCycle<HTMLUListElement>({
    onFound: async (el) => {
      const lists = el.querySelectorAll('li')
      lists.forEach(add)
    },
    onRemove: async (el) => remove(el),
  }, 'ul.simple_list, ul.efu5n7d0')
}
