const motionSurface = '.home-page, .subpage-layout, .portal-viewport, .admin-shell, .login-page'
const pressable = [
  'button', '[role="button"]', '.menu-item', '.site-button', '.btn-cobalt-pill', '.btn-frost-pill',
  '.btn-frost-full', '.btn-cobalt-full', '.corner-circle-btn', '.corner-arrow-btn', '.filter-glass-pill',
  '.hosting-cta', '.linktree-pill', '.support-cta', '.admin-nav-link', '.login-back'
].join(', ')

export default defineNuxtPlugin((nuxtApp) => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
  const springAnimations = new WeakMap<HTMLElement, Animation>()
  const pointerPresses = new Map<number, HTMLElement>()
  let keyboardPress: HTMLElement | undefined

  function findControl(target: EventTarget | null) {
    if (!(target instanceof Element)) return
    const control = target.closest<HTMLElement>(pressable)
    if (control?.closest(motionSurface) && !control.closest('[inert]') && !control.matches(':disabled, [aria-disabled="true"]')) return control
  }

  function press(control: HTMLElement) {
    springAnimations.get(control)?.cancel()
    springAnimations.set(control, control.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(0.965)' }],
      { duration: 90, easing: 'ease-out', fill: 'forwards', composite: 'add' }
    ))
  }

  function release(control: HTMLElement) {
    const pressed = springAnimations.get(control)
    if (!pressed) return
    const progress = pressed.effect?.getComputedTiming().progress ?? 0
    const startScale = 1 - 0.035 * progress
    pressed.cancel()
    if (reducedMotion.matches || !control.isConnected) return
    springAnimations.set(control, control.animate([
      { transform: `scale(${startScale})`, offset: 0 },
      { transform: 'scale(1.025)', offset: 0.43 },
      { transform: 'scale(0.994)', offset: 0.74 },
      { transform: 'scale(1)', offset: 1 }
    ], { duration: 340, easing: 'ease-out', composite: 'add' }))
  }

  document.addEventListener('pointerdown', event => {
    if (reducedMotion.matches || !event.isPrimary || event.button !== 0) return
    const control = findControl(event.target)
    if (!control) return
    pointerPresses.set(event.pointerId, control)
    press(control)
  }, { passive: true })

  function releasePointer(event: PointerEvent) {
    const control = pointerPresses.get(event.pointerId)
    if (!control) return
    pointerPresses.delete(event.pointerId)
    release(control)
  }

  document.addEventListener('pointerup', releasePointer, { passive: true })
  document.addEventListener('pointercancel', releasePointer, { passive: true })
  document.addEventListener('keydown', event => {
    if (reducedMotion.matches || event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return
    keyboardPress = findControl(event.target)
    if (keyboardPress) press(keyboardPress)
  })
  document.addEventListener('keyup', event => {
    if (!keyboardPress || (event.key !== 'Enter' && event.key !== ' ')) return
    release(keyboardPress)
    keyboardPress = undefined
  })

  if (typeof IntersectionObserver === 'undefined') return

  const revealed = new WeakSet<Element>()
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      const item = entry.target
      observer.unobserve(item)
      revealed.add(item)
      if (reducedMotion.matches) continue
      item.animate([
        { opacity: 0.38, translate: '0 14px' },
        { opacity: 1, translate: '0 0' }
      ], { duration: 460, easing: 'cubic-bezier(0.18, 0.75, 0.3, 1)' })
    }
  }, { threshold: 0.12 })

  function observeContent() {
    observer.disconnect()
    if (reducedMotion.matches) return
    for (const item of document.querySelectorAll('[data-motion-reveal]')) {
      if (item.closest(motionSurface) && !revealed.has(item)) observer.observe(item)
    }
  }

  nuxtApp.hook('app:mounted', observeContent)
  nuxtApp.hook('page:finish', observeContent)
})
