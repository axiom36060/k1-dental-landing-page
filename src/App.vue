<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useUi } from './store'
import { initMotion, lenis } from './motion'

const ui = useUi()
const root = ref(null)
const slides = ref(null)
const scrolled = ref(false)
const hasDoctor = ref(false) // drop a portrait at public/doctor.jpg to fill the slot

const WA = 'https://wa.me/918792885556'
const u = (id, w) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=70&w=${w}&auto=format&fit=crop`

const treatments = [
  ['General & Preventive Dentistry', 'Check-ups, cleaning & everyday care that keeps problems small.', 'Dental check-up', '1606811971618-4486d14f3f99'],
  ['Cosmetic & Aesthetic Dentistry', 'Smile designing & makeovers planned around your face.', 'Bright smile close-up', '1677026010083-78ec7f1b84ed'],
  ['Dental Implants & Tooth Replacement', 'Permanent, natural-looking teeth that feel like your own.', 'Implant model', '1777445826358-f95518f49b44'],
  ['Restorative Dentistry', 'Repair, strengthen & rebuild worn or damaged teeth.', 'Crown / filling', '1771442873035-474765b40ac6'],
  ["Children's Dentistry", 'Gentle, patient care for little smiles.', 'Child patient', '1588776814546-daab30f310ce'],
  ['Gum & Oral Care', 'Healthy foundations that protect your smile for life.', 'Gum care', '1489278353717-f64c6ee8a4d2'],
  ['Emergency Dental Care', 'Urgent help with pain, swelling or a broken tooth.', 'Emergency visit', '1771442873038-dda05b6ca447'],
].map(([name, desc, ph, id], i) => ({ name, desc, src: u(id, 1000), alt: ph + ' photo', num: String(i + 1).padStart(2, '0') }))

// Illustrative stock photos until real patient cases are added (see todo.md).
const smiles = [
  ['1494790108377-be9c29b29330', 'Smile Designing'],
  ['1580489944761-15a19d654956', 'Cosmetic Dentistry'],
  ['1507003211169-0a1dd7228f2d', 'Dental Implants'],
  ['1573496359142-b8d87734a5a2', 'Restorative Care'],
  ['1508214751196-bcfd4ca60f91', 'Gum & Oral Care'],
]

const navLinks = [['#about', 'About'], ['#dentist', 'Dentist'], ['#studio', 'The Studio'], ['#treatments', 'Treatments'], ['#smiles', 'Smiles'], ['#visit', 'Contact']]
const studio = [
  ['1643660526741-094639fbe53a', 'Clinic exterior / MS Arcade'],
  ['1598256989800-fe5f95da9787', 'Operatory with natural light'],
  ['1606811856475-5e6fcdc6e509', 'Sterilisation area'],
]
const contactRows = [
  ['Address', '#76/1, MS Arcade, Above Bodycraft, Pai Layout, Near Hulimavu Metro Station, Hulimavu, Bannerghatta Road, Bengaluru, 560076'],
  ['Call', '8792885556', 'tel:8792885556'],
  ['Email', 'k1dantastudio@gmail.com', 'mailto:k1dantastudio@gmail.com', 'overflow-wrap:anywhere'],
  ['Web', 'www.k1antastudio.in', 'https://www.k1antastudio.in'],
  ['Hours', 'To be confirmed', null, 'color:#a99ea1'],
]

const cardH = computed(() => (ui.phone ? '380px' : '420px'))
const mapH = computed(() => (ui.phone ? '280px' : '480px'))
const track = computed(() => ui.phone
  ? { display: 'flex', gap: '12px', overflowX: 'auto', scrollSnapType: 'x mandatory', margin: '0 calc(-1 * clamp(16px,3vw,40px))', padding: '0 11vw 4px', scrollbarWidth: 'none' }
  : { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '16px' })

// Header turns solid once the hero is mostly scrolled past; stays clear over the open menu.
const solid = computed(() => scrolled.value && !ui.showMenu)

const slide = (dir) => {
  const el = slides.value
  el.scrollBy({ left: dir * (el.firstElementChild.offsetWidth + 16), behavior: 'smooth' })
}

const go = (href) => {
  ui.menuOpen = false
  const target = document.querySelector(href)
  if (lenis) { lenis.start(); lenis.scrollTo(target, { offset: -32 }) }
  else target.scrollIntoView({ behavior: 'smooth' })
}

watch(() => ui.showMenu, (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  open ? lenis?.stop() : lenis?.start()
})

const onResize = () => (ui.w = window.innerWidth)
const onScroll = () => (scrolled.value = window.scrollY > window.innerHeight * 0.8)
let stopMotion
onMounted(() => {
  window.addEventListener('resize', onResize)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  stopMotion = initMotion(root.value)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  window.removeEventListener('scroll', onScroll)
  stopMotion?.()
})
</script>

<template>
<div ref="root" style="background:#faf8f5;overflow-x:clip">

<header class="hdr" :class="{ solid }">
  <div class="hdr-in">
    <a href="#top" class="hdr-brand" aria-label="K1 Danta Studio — home">
      <img :src="solid ? '/assets/k1-mark-clear.png' : '/assets/k1-mark-white.png'" alt="">
      <span v-if="!ui.phone" style="line-height:1.15"><b style="font-weight:600;font-size:15px">K1 Danta Studio</b><small>ಕೆ1 ದಂತ ಸ್ಟುಡಿಯೋ</small></span>
    </a>
    <nav v-if="!ui.narrow" class="hdr-nav" :class="solid ? 'glass-light' : 'glass-dark'">
      <a v-for="[href, label] in navLinks" :key="href" :href="href">{{ label }}</a>
    </nav>
    <div class="hdr-actions">
      <a :href="WA" class="btn btn-white">{{ ui.phone ? 'Book' : 'Book appointment' }}</a>
      <button v-if="ui.narrow" class="burger" :class="{ open: ui.menuOpen }" @click="ui.toggleMenu()" :aria-label="ui.menuOpen ? 'Close menu' : 'Open menu'" :aria-expanded="ui.menuOpen"><span><i></i><i></i></span></button>
    </div>
  </div>
</header>

<Transition name="menu" :duration="{ enter: 950, leave: 450 }">
  <div v-if="ui.showMenu" class="menu">
    <nav>
      <a v-for="([href, label], i) in navLinks" :key="href" :href="href" :style="{ '--i': i }" @click.prevent="go(href)"><small>{{ String(i + 1).padStart(2, '0') }}</small>{{ label }}</a>
    </nav>
    <div class="menu-foot">
      <p>#76/1, MS Arcade, Pai Layout, near Hulimavu Metro, Bengaluru</p>
      <div><a :href="WA" class="btn btn-white">WhatsApp</a><a href="tel:8792885556" class="btn btn-glass glass">Call now</a></div>
    </div>
  </div>
</Transition>

<section id="top" class="hero" data-screen-label="Hero">
  <img data-hero-img :src="u('1777331903190-341a3dd0441b', 2400)" alt="Smiling patient in a bright treatment room" fetchpriority="high">
  <div class="hero-shade"></div>
  <div class="hero-in">
    <div data-hero-in class="badge glass"><i></i>Now open in Hulimavu, Bengaluru</div>
    <h1 data-hero-in>Your smile, <span class="accent">our signature.</span></h1>
    <div data-hero-in class="hero-cta">
      <a :href="WA" class="btn btn-white">Book on WhatsApp</a>
      <a href="tel:8792885556" class="btn btn-glass glass">Call now</a>
    </div>
  </div>
</section>

<main class="wrap">

  <section id="about" data-screen-label="About" style="padding:clamp(56px,8vw,120px) 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:clamp(32px,5vw,80px);align-items:center">
    <div data-reveal style="display:grid;grid-template-columns:1.1fr .9fr;gap:12px;height:clamp(340px,42vw,560px)">
      <div style="position:relative;border-radius:24px;overflow:hidden"><img data-zoom :src="u('1762625570087-6d98fca29531', 1800)" alt="Reception / waiting lounge" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"></div>
      <div style="display:grid;grid-template-rows:1fr auto;gap:14px">
        <div style="position:relative;border-radius:24px;overflow:hidden"><img data-zoom :src="u('1629909613654-28e377c37b09', 1800)" alt="Treatment chair detail" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"></div>
        <div style="background:#8c1032;color:#fff;border-radius:24px;padding:20px"><div data-count="7" style="font-family:'Instrument Serif',serif;font-size:44px;line-height:1">7</div><div style="font-size:14px;opacity:.85;margin-top:6px">specialities under one roof</div></div>
      </div>
    </div>
    <div data-reveal style="display:flex;flex-direction:column;gap:22px">
      <span class="eyebrow">About the studio</span>
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,4vw,60px);line-height:1.02;letter-spacing:-.03em;text-wrap:balance">Where comfort meets <span class="accent">comprehensive</span> dental care</h2>
      <p style="margin:0;font-size:17px;line-height:1.6;color:#4d4346;text-wrap:pretty">K1 Danta Studio is built around a simple idea: good dentistry should never feel rushed, and never cost more than it needs to. Every plan starts with an honest examination and a clear explanation of what we found.</p>
      <p style="margin:0;font-size:17px;line-height:1.6;color:#4d4346;text-wrap:pretty">Implants, smile designing, root canals and children's dentistry all happen in one place, kept to <b style="font-weight:600;color:#8c1032">hospital-grade hygiene standards</b>.</p>
      <a href="#treatments" style="align-self:flex-start;display:flex;align-items:center;gap:10px;font-weight:500;font-size:15px;margin-top:6px">Explore treatments <span style="width:34px;height:34px;border-radius:50%;background:#1a1416;color:#fff;display:grid;place-items:center">→</span></a>
    </div>
  </section>

  <section id="dentist" data-screen-label="Dentist" style="padding:clamp(56px,8vw,120px) 0 0">
    <div data-reveal style="background:#f3e7e9;border-radius:clamp(24px,3vw,40px);padding:clamp(16px,2vw,24px);display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr));gap:clamp(24px,4vw,64px);align-items:center">
      <div style="position:relative;aspect-ratio:4/5;border-radius:24px;overflow:hidden">
        <div style="position:absolute;inset:0;overflow:hidden;background:rgba(127,127,127,.08);font:13px/1.3 system-ui,-apple-system,sans-serif">
          <img v-show="hasDoctor" :src="'/doctor.jpg'" alt="Portrait — Dr. Nandini N" @load="hasDoctor = true" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block">
          <template v-if="!hasDoctor">
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:12px">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="opacity:.45"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>
              <div style="max-width:90%;font-weight:500;letter-spacing:.01em;opacity:.75">Portrait — Dr. Nandini N</div>
            </div>
            <div style="position:absolute;inset:0;pointer-events:none;border:1.5px dashed currentColor;opacity:.35"></div>
          </template>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:22px;padding:clamp(4px,2vw,32px)">
        <span class="eyebrow">Meet your dentist</span>
        <h2 style="margin:0;font-weight:400;font-size:clamp(40px,5vw,76px);line-height:.98;letter-spacing:-.035em">Dr. Nandini <span class="accent">N</span></h2>
        <div style="display:flex;flex-wrap:wrap;gap:8px"><span style="background:#8c1032;color:#fff;border-radius:999px;padding:7px 14px;font-size:13px">Dental Surgeon</span></div>
        <p style="margin:0;font-size:17px;line-height:1.6;color:#4d4346;max-width:520px;text-wrap:pretty">Dr. Nandini takes the time to understand each concern, explain every option, and build a plan around <span class="accent" style="font-size:1.15em">your goals</span> rather than around a price list.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px">
          <div style="background:#fff;border-radius:18px;padding:16px"><div style="font-size:13px;color:#7a6f72;margin-bottom:4px">She focuses on</div><div style="font-size:15px;line-height:1.4">Honest, clear communication &amp; gentle, comfortable care</div></div>
          <div style="background:#fff;border-radius:18px;padding:16px"><div style="font-size:13px;color:#7a6f72;margin-bottom:4px">And on</div><div style="font-size:15px;line-height:1.4">Personalised treatment planning &amp; long-term relationships</div></div>
        </div>
      </div>
    </div>
  </section>

  <section id="studio" data-screen-label="Studio" style="padding:clamp(56px,8vw,120px) 0 0">
    <div data-reveal style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;margin-bottom:clamp(28px,4vw,48px)">
      <span class="eyebrow">The studio</span>
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,4vw,60px);line-height:1.02;letter-spacing:-.03em;max-width:760px;text-wrap:balance">A calm, spotless space <span class="accent">near Hulimavu Metro</span></h2>
    </div>
    <div data-stagger :style="track">
      <div v-for="[id, alt] in studio" :key="id" :style="{ height: cardH }" style="position:relative;flex:0 0 78vw;scroll-snap-align:center;border-radius:24px;overflow:hidden"><img data-zoom :src="u(id, 1800)" :alt="alt" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"></div>
    </div>
  </section>

  <section id="treatments" data-screen-label="Treatments" style="padding:clamp(56px,8vw,120px) 0 0">
    <div data-reveal class="wwd-head">
      <span class="eyebrow">What we do</span>
      <h2>Care designed around <span class="accent">your smile goals.</span></h2>
      <p class="sub">From routine check-ups to full mouth rehabilitation, planned around your comfort and budget.</p>
    </div>
    <div data-stagger class="wwd-grid">
      <a v-for="t in treatments" :key="t.num" href="#visit" class="wwd-tile">
        <img :src="t.src" :alt="t.alt" loading="lazy">
        <div class="wwd-cap glass-dark">
          <div class="wwd-num">{{ t.num }}<span aria-hidden="true">↗</span></div>
          <h3>{{ t.name }}</h3>
          <p>{{ t.desc }}</p>
        </div>
      </a>
      <a :href="WA" class="wwd-tile wwd-cta">
        <img :src="u('1629909613654-28e377c37b09', 1000)" alt="" loading="lazy">
        <div class="wwd-cap glass-dark">
          <h3>Not sure what you need?</h3>
          <p>Book a check-up and Dr. Nandini will walk you through every option.</p>
          <span class="u-link">Book a consultation →</span>
        </div>
      </a>
    </div>
  </section>
</main>

<section id="smiles" class="smiles on-dark" data-screen-label="Smiles" style="margin-top:clamp(56px,8vw,120px)">
  <div class="smiles-pin">
    <div class="smiles-content">
      <div class="smiles-head">
        <span class="eyebrow">Smile library</span>
        <h2>Every smile, <span class="accent">thoughtfully designed.</span></h2>
        <p class="sub">A glimpse of the smiles we create at K1 Danta Studio</p>
      </div>
      <div class="slider">
        <div ref="slides" class="slides">
          <figure v-for="([id, label], i) in smiles" :key="id">
            <img :src="u(id, 700)" :alt="label + ' — illustrative photo'" loading="lazy">
            <figcaption>{{ String(i + 1).padStart(2, '0') }} · {{ label }}</figcaption>
          </figure>
        </div>
        <button class="s-btn s-prev glass-dark" aria-label="Previous smile" @click="slide(-1)">‹</button>
        <button class="s-btn s-next glass-dark" aria-label="Next smile" @click="slide(1)">›</button>
      </div>
      <a :href="WA" class="u-link">Your smile could be next — book a consultation</a>
      <p class="smiles-note">Illustrative photos · patient cases coming soon</p>
    </div>
    <div class="split split-top" data-split-top><img :src="u('1677026010083-78ec7f1b84ed', 2000)" alt=""></div>
    <div class="split split-bot" data-split-bot><img :src="u('1677026010083-78ec7f1b84ed', 2000)" alt=""></div>
    <div class="split-label" data-split-label>Your smile, our signature</div>
  </div>
</section>

<div class="wrap">
  <section id="visit" data-screen-label="Visit" style="padding:clamp(56px,8vw,120px) 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:16px">
    <div data-reveal class="on-dark" style="background:#1a1416;color:#faf8f5;border-radius:clamp(24px,3vw,40px);padding:clamp(28px,4vw,56px);display:flex;flex-direction:column;gap:28px">
      <span class="eyebrow">Visit us</span>
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,4vw,58px);line-height:1.02;letter-spacing:-.03em">Conveniently located <span class="accent">in Hulimavu</span></h2>
      <div style="display:flex;flex-direction:column;gap:0">
        <div v-for="[label, value, href, extra] in contactRows" :key="label" style="border-top:1px solid rgba(255,255,255,.14);padding:16px 0;display:grid;grid-template-columns:90px minmax(0,1fr);gap:12px">
          <span style="font-size:13px;color:#a99ea1">{{ label }}</span>
          <a v-if="href" :href="href" :style="'font-size:15px;' + (extra || '')">{{ value }}</a>
          <span v-else :style="'font-size:15px;' + (label === 'Address' ? 'line-height:1.5;' : '') + (extra || '')">{{ value }}</span>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto">
        <a :href="WA" class="h-bright" style="background:#8c1032;color:#fff;border-radius:999px;padding:12px 20px;font-size:14px">Book now</a>
        <a href="https://maps.google.com/?q=MS+Arcade+Pai+Layout+Hulimavu+Bengaluru" class="h-glass glass" style="border-radius:999px;padding:12px 20px;font-size:14px">Get directions ↗</a>
      </div>
    </div>
    <div data-reveal :style="{ minHeight: mapH }" style="position:relative;border-radius:clamp(24px,3vw,40px);overflow:hidden;background:#e9e2e3"><iframe title="Map to K1 Danta Studio" src="https://maps.google.com/maps?q=Hulimavu%20Metro%20Station%2C%20Bannerghatta%20Road%2C%20Bengaluru&z=16&output=embed" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
  </section>

  <section data-screen-label="CTA" style="padding:clamp(56px,8vw,120px) 0">
    <div data-reveal class="on-dark" style="background:#8c1032;color:#fff;border-radius:clamp(24px,3vw,40px);padding:clamp(40px,7vw,96px) clamp(24px,4vw,56px);text-align:center;display:flex;flex-direction:column;align-items:center;gap:28px">
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,5vw,76px);line-height:1;letter-spacing:-.035em;max-width:900px;text-wrap:balance">Your next step toward a <span class="accent">healthier, more confident</span> smile</h2>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
        <a :href="WA" class="btn btn-white">Book Now</a>
        <a href="tel:8792885556" class="btn btn-glass glass">+91 87928 85556</a>
      </div>
    </div>
  </section>
</div>

<footer style="border-top:1px solid rgba(0,0,0,.08)">
  <div style="max-width:1400px;margin:0 auto;padding:clamp(40px,5vw,64px) clamp(16px,3vw,40px) 28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:32px">
    <div style="display:flex;flex-direction:column;gap:12px"><img src="/assets/k1-logo.png" alt="K1 Danta Studio — Your smile, our signature" style="width:170px;mix-blend-mode:multiply"></div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:15px"><span class="eyebrow" style="font-size:11px">Explore</span><a v-for="[href, label] in navLinks.slice(0, 5)" :key="href" :href="href">{{ label }}</a></div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:15px"><span class="eyebrow" style="font-size:11px">Contact</span><a href="tel:8792885556">8792885556</a><a href="mailto:k1dantastudio@gmail.com">k1dantastudio@gmail.com</a><a :href="WA">WhatsApp</a></div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:15px"><span class="eyebrow" style="font-size:11px">Address</span><span style="line-height:1.5;color:#4d4346">#76/1, MS Arcade, Above Bodycraft, Pai Layout, Hulimavu, Bannerghatta Road, Bengaluru, 560076</span></div>
  </div>
  <div style="max-width:1400px;margin:0 auto;padding:18px clamp(16px,3vw,40px) 28px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:13px;color:#7a6f72;border-top:1px solid rgba(0,0,0,.06)">
    <span>© 2026 K1 Danta Studio. All rights reserved.</span><span>Dr. Nandini N</span>
  </div>
</footer>
</div>
</template>
