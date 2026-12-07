export interface TogetterComment {
  elm: HTMLElement
  title: string
}

function getTitle(li: HTMLElement): string {
  return li.querySelector('a h3')?.textContent?.trim() ?? ''
}

export default function (li: HTMLElement): TogetterComment {
  return {
    elm: li,
    title: getTitle(li),
  }
}