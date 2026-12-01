import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Smooth scroll + entrance animations. Every tween ends on the design's own
// resting state, so the finished page is pixel-identical to the static design.
export function initMotion(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  const lenis = new Lenis({ lerp: 0.1, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  const ctx = gsap.context(() => {
    // Hero: photo settles in, copy rises.
    gsap.from('[data-hero-img]', { scale: 1.12, duration: 1.8, ease: 'power3.out' })
    gsap.from('[data-hero-in]', { y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.2 })

    // Section copy and blocks fade up as they enter.
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 48, autoAlpha: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    // Card tracks stagger in.
    gsap.utils.toArray('[data-stagger]').forEach((track) => {
      gsap.from(track.children, {
        y: 60, autoAlpha: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08,
        scrollTrigger: { trigger: track, start: 'top 85%', once: true },
      })
    })

    // Images inside rounded frames: slow zoom-out as they come into view.
    gsap.utils.toArray('[data-zoom]').forEach((img) => {
      gsap.fromTo(img, { scale: 1.15 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'center center', scrub: true },
      })
    })

    // "7 specialities" counts up.
    root.querySelectorAll('[data-count]').forEach((el) => {
      const n = { v: 0 }
      el.textContent = '0'
      gsap.to(n, {
        v: +el.dataset.count, duration: 1.4, ease: 'power2.out',
        onUpdate: () => (el.textContent = Math.round(n.v)),
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      })
    })
  }, root)

  return () => {
    ctx.revert()
    gsap.ticker.remove(tick)
    lenis.destroy()
  }
}
