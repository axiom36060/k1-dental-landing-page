import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Live binding: App.vue pauses it while the menu is open.
export let lenis = null

export function initMotion(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}

  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -32 } })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t) => lenis.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  const ctx = gsap.context(() => {
    // Hero: photo settles in, copy rises, header drops in.
    gsap.from('[data-hero-img]', { scale: 1.12, duration: 2, ease: 'power3.out' })
    gsap.from('[data-hero-in]', { y: 40, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: 0.12, delay: 0.2 })
    gsap.from('.hdr-in', { y: -24, autoAlpha: 0, duration: 1, ease: 'power3.out', delay: 0.4 })

    // Section copy and blocks fade up as they enter.
    gsap.utils.toArray('[data-reveal]').forEach((el) => {
      gsap.from(el, {
        y: 48, autoAlpha: 0, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    // Card grids stagger in.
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

    // Smile library: the smile splits open as you scroll, revealing the gallery.
    const smiles = root.querySelector('.smiles')
    if (smiles) {
      gsap.timeline({ scrollTrigger: { trigger: smiles, start: 'top top', end: 'bottom bottom', scrub: 0.6 } })
        .to('[data-split-top]', { yPercent: -55, ease: 'power1.in' }, 0)
        .to('[data-split-bot]', { yPercent: 55, ease: 'power1.in' }, 0)
        .to('[data-split-label]', { autoAlpha: 0, letterSpacing: '1em', duration: 0.35, ease: 'none' }, 0)
        .from('.smiles-content', { scale: 0.9, autoAlpha: 0.15, ease: 'none' }, 0)
        .to({}, { duration: 0.5 }) // hold the open gallery before unpinning
    }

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
    lenis = null
  }
}
