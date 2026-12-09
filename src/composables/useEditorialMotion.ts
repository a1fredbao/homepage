import { animate, scroll, stagger } from 'motion'
import { onMounted, onScopeDispose, type Ref } from 'vue'

/** Motion stays inside its owning component; nothing rewrites Vue-managed text. */
export function useHeroEntrance(root: Ref<HTMLElement | null>) {
  const cleanups: Array<() => void> = []
  onMounted(() => {
    if (!root.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const headline = root.value.querySelectorAll<HTMLElement>('[data-enter-line]')
    const details = root.value.querySelectorAll<HTMLElement>('[data-enter-detail]')
    const titleAnimation = animate(
      headline,
      { y: [44, 0], opacity: [0, 1] },
      { duration: 0.75, delay: stagger(0.09), ease: [0.22, 1, 0.36, 1] },
    )
    const detailAnimation = animate(
      details,
      { y: [12, 0], opacity: [0, 1] },
      { duration: 0.5, delay: stagger(0.05, { startDelay: 0.25 }), ease: 'easeOut' },
    )
    cleanups.push(
      () => titleAnimation.stop(),
      () => detailAnimation.stop(),
    )
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const rest = () => {
      if (query.matches) {
        titleAnimation.complete()
        detailAnimation.complete()
      }
    }
    query.addEventListener('change', rest)
    cleanups.push(() => query.removeEventListener('change', rest))
  })
  onScopeDispose(() => {
    for (const cleanup of cleanups) cleanup()
  })
}

export function useStatementMotion(root: Ref<HTMLElement | null>) {
  const cleanups: Array<() => void> = []
  onMounted(() => {
    const element = root.value
    if (!element) return
    const query = matchMedia('(prefers-reduced-motion: reduce)')
    const words = [...element.querySelectorAll<HTMLElement>('[data-word]')]
    let stop: (() => void) | undefined
    const update = () => {
      stop?.()
      stop = undefined
      if (query.matches) {
        for (const word of words) word.dataset.active = 'true'
        return
      }
      stop = scroll(
        (progress) => {
          const count = Math.ceil(progress * words.length)
          words.forEach((word, index) => {
            word.dataset.active = String(index < count)
          })
        },
        { target: element, offset: ['start 85%', 'end 40%'] },
      )
    }
    update()
    query.addEventListener('change', update)
    cleanups.push(() => {
      stop?.()
      query.removeEventListener('change', update)
    })
  })
  onScopeDispose(() => {
    for (const cleanup of cleanups) cleanup()
  })
}
