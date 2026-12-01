<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useUi } from './store'
import { initMotion } from './motion'

const ui = useUi()
const root = ref(null)
const hasDoctor = ref(false) // drop a portrait at public/doctor.jpg to fill the slot

const WA = 'https://wa.me/918792885556'
const u = (id, w) => `https://images.unsplash.com/photo-${id}?fm=jpg&q=70&w=${w}&auto=format&fit=crop`

const treatments = [
  ['General & Preventive Dentistry', 'Check-ups, cleaning & everyday care', 'Dental check-up', '1606811971618-4486d14f3f99'],
  ['Cosmetic & Aesthetic Dentistry', 'Smile designing & makeovers', 'Bright smile close-up', '1677026010083-78ec7f1b84ed'],
  ['Dental Implants & Tooth Replacement', 'Permanent, natural-looking teeth', 'Implant model', '1777445826358-f95518f49b44'],
  ['Restorative Dentistry', 'Repair, strengthen & rebuild', 'Crown / filling', '1771442873035-474765b40ac6'],
  ["Children's Dentistry", 'Gentle care for little smiles', 'Child patient', '1588776814546-daab30f310ce'],
  ['Gum & Oral Care', 'Healthy foundations for life', 'Gum care', '1489278353717-f64c6ee8a4d2'],
  ['Emergency Dental Care', 'Urgent help when you need it', 'Emergency visit', '1771442873038-dda05b6ca447'],
].map(([name, desc, ph, id], i) => ({ name, desc, src: u(id, 1200), alt: ph + ' photo', num: String(i + 1).padStart(2, '0') }))

const navLinks = [['#about', 'About'], ['#dentist', 'Dentist'], ['#studio', 'The Studio'], ['#treatments', 'Treatments'], ['#visit', 'Contact']]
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
  ? { display: 'flex', gap: '12px', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollPaddingLeft: 'clamp(16px,3vw,40px)', margin: '0 calc(-1 * clamp(16px,3vw,40px))', padding: '0 clamp(16px,3vw,40px) 4px', scrollbarWidth: 'none' }
  : { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))', gap: '16px' })

const onResize = () => (ui.w = window.innerWidth)
let stopMotion
onMounted(() => {
  window.addEventListener('resize', onResize)
  stopMotion = initMotion(root.value)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  stopMotion?.()
})
</script>

<template>
<div ref="root" style="background:#faf8f5;overflow-x:clip">

<header style="position:sticky;top:0;z-index:20;background:rgba(250,248,245,.9);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)">
  <div style="max-width:1400px;margin:0 auto;padding:12px clamp(16px,3vw,40px);display:flex;align-items:center;justify-content:space-between;gap:20px">
    <a href="#top" style="display:flex;align-items:center;gap:10px"><img src="/assets/k1-mark.png" alt="K1 Danta Studio" style="height:42px;mix-blend-mode:multiply"><span v-if="!ui.phone" style="display:flex;flex-direction:column;line-height:1.1"><span style="font-weight:600;font-size:15px">K1 Danta Studio</span><span style="font-size:11px;color:#7a6f72">ಕೆ1 ದಂತ ಸ್ಟುಡಿಯೋ</span></span></a>
    <nav v-if="!ui.narrow" style="display:flex;gap:6px;font-size:14px;background:#fff;border-radius:999px;padding:5px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 0 0 1px rgba(0,0,0,.05)">
      <a v-for="[href, label] in navLinks" :key="href" :href="href" class="h-pill" style="padding:8px 16px;border-radius:999px">{{ label }}</a>
    </nav>
    <div style="display:flex;gap:8px;align-items:center">
      <a :href="WA" class="h-wine" style="background:#8c1032;color:#fff;border-radius:999px;padding:11px 20px;font-size:14px;font-weight:500">{{ ui.phone ? 'Book' : 'Book appointment' }}</a>
      <button v-if="ui.narrow" @click="ui.toggleMenu()" :aria-label="ui.menuOpen ? 'Close menu' : 'Open menu'" :aria-expanded="ui.menuOpen" style="width:42px;height:42px;border-radius:999px;border:0;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.08);font-size:14px;cursor:pointer;color:#1a1416">{{ ui.menuOpen ? '✕' : '☰' }}</button>
    </div>
  </div>
  <nav v-if="ui.showMenu" style="display:flex;flex-direction:column;padding:4px 16px 20px;font-size:26px;font-family:'Instrument Serif',serif">
    <a v-for="[href, label] in navLinks" :key="href" :href="href" @click="ui.toggleMenu()" style="padding:12px 0;border-top:1px solid rgba(0,0,0,.08)">{{ label }}</a>
  </nav>
</header>

<main id="top" style="max-width:1400px;margin:0 auto;padding:0 clamp(16px,3vw,40px)">

  <section data-screen-label="Hero" style="padding-top:8px">
    <div :style="{ height: ui.phone ? 'max(420px, calc(100svh - 160px))' : 'clamp(480px,86vh,840px)' }" style="position:relative;border-radius:clamp(20px,2.4vw,36px);overflow:hidden;background:#2a2023">
      <img data-hero-img :src="u('1777331903190-341a3dd0441b', 1800)" alt="Hero photo — smiling patient / bright treatment room" fetchpriority="high" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block">
      <div style="position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(20,10,13,0) 35%,rgba(20,10,13,.62) 100%)"></div>
      <div style="position:absolute;left:0;right:0;bottom:0;padding:clamp(20px,3.4vw,48px) clamp(20px,3.4vw,48px) clamp(48px,4.6vw,64px);display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;pointer-events:none">
        <div style="max-width:820px;color:#fff">
          <div data-hero-in style="display:inline-flex;align-items:center;gap:8px;background:rgba(255,255,255,.16);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:999px;padding:7px 14px;font-size:13px;margin-bottom:20px"><span style="width:6px;height:6px;border-radius:50%;background:#ff9fb4"></span>Now open in Hulimavu, Bengaluru</div>
          <h1 data-hero-in style="margin:0;font-weight:400;font-size:clamp(46px,7.2vw,112px);line-height:.95;letter-spacing:-.035em;text-wrap:balance">Your smile, <span style="font-family:'Instrument Serif',serif;font-style:italic;letter-spacing:-.01em">our signature.</span></h1>
        </div>
        <div v-if="!ui.phone" data-hero-in style="pointer-events:auto;display:flex;gap:8px;width:min(100%,300px)">
          <a :href="WA" class="h-wine" style="flex:1;text-align:center;background:#8c1032;color:#fff;border-radius:999px;padding:11px 14px;font-size:14px">WhatsApp</a>
          <a href="tel:8792885556" style="flex:1;text-align:center;background:#fff;color:#1a1416;border-radius:999px;padding:11px 14px;font-size:14px">Call now</a>
        </div>
      </div>
    </div>
    <div v-if="ui.phone" style="margin-top:12px">
      <div style="display:flex;gap:8px">
        <a :href="WA" style="flex:1;text-align:center;background:#8c1032;color:#fff;border-radius:999px;padding:13px 14px;font-size:14px">WhatsApp</a>
        <a href="tel:8792885556" style="flex:1;text-align:center;background:#f3e7e9;border-radius:999px;padding:13px 14px;font-size:14px">Call now</a>
      </div>
    </div>
  </section>

  <section id="about" data-screen-label="About" style="padding:clamp(56px,8vw,120px) 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,420px),1fr));gap:clamp(32px,5vw,80px);align-items:center">
    <div data-reveal style="display:grid;grid-template-columns:1.1fr .9fr;gap:12px;height:clamp(340px,42vw,560px)">
      <div style="position:relative;border-radius:24px;overflow:hidden"><img data-zoom :src="u('1762625570087-6d98fca29531', 1800)" alt="Reception / waiting lounge" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"></div>
      <div style="display:grid;grid-template-rows:1fr auto;gap:14px">
        <div style="position:relative;border-radius:24px;overflow:hidden"><img data-zoom :src="u('1629909613654-28e377c37b09', 1800)" alt="Treatment chair detail" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"></div>
        <div style="background:#8c1032;color:#fff;border-radius:24px;padding:20px"><div data-count="7" style="font-family:'Instrument Serif',serif;font-size:44px;line-height:1">7</div><div style="font-size:14px;opacity:.85;margin-top:6px">specialities under one roof</div></div>
      </div>
    </div>
    <div data-reveal style="display:flex;flex-direction:column;gap:22px">
      <span style="align-self:flex-start;background:#f3e7e9;color:#8c1032;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:500">About the studio</span>
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,4vw,60px);line-height:1.02;letter-spacing:-.03em;text-wrap:balance">Where comfort meets <span style="font-family:'Instrument Serif',serif;font-style:italic">comprehensive</span> dental care</h2>
      <p style="margin:0;font-size:17px;line-height:1.6;color:#4d4346;text-wrap:pretty">K1 Danta Studio is built around a simple idea: good dentistry should never feel rushed, and never cost more than it needs to. Every plan starts with an honest examination and a clear explanation of what we found.</p>
      <p style="margin:0;font-size:17px;line-height:1.6;color:#4d4346;text-wrap:pretty">Implants, smile designing, root canals and children's dentistry all happen in one place, kept to hospital-grade hygiene standards.</p>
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
        <span style="align-self:flex-start;background:#fff;color:#8c1032;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:500">Meet your dentist</span>
        <h2 style="margin:0;font-weight:400;font-size:clamp(40px,5vw,76px);line-height:.98;letter-spacing:-.035em">Dr. Nandini <span style="font-family:'Instrument Serif',serif;font-style:italic">N</span></h2>
        <div style="display:flex;flex-wrap:wrap;gap:8px"><span style="background:#8c1032;color:#fff;border-radius:999px;padding:7px 14px;font-size:13px">Dental Surgeon</span></div>
        <p style="margin:0;font-size:17px;line-height:1.6;color:#4d4346;max-width:520px;text-wrap:pretty">Dr. Nandini takes the time to understand each concern, explain every option, and build a plan around your goals rather than around a price list.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,200px),1fr));gap:12px">
          <div style="background:#fff;border-radius:18px;padding:16px"><div style="font-size:13px;color:#7a6f72;margin-bottom:4px">She focuses on</div><div style="font-size:15px;line-height:1.4">Honest, clear communication &amp; gentle, comfortable care</div></div>
          <div style="background:#fff;border-radius:18px;padding:16px"><div style="font-size:13px;color:#7a6f72;margin-bottom:4px">And on</div><div style="font-size:15px;line-height:1.4">Personalised treatment planning &amp; long-term relationships</div></div>
        </div>      </div>
    </div>
  </section>

  <section id="studio" data-screen-label="Studio" style="padding:clamp(56px,8vw,120px) 0 0">
    <div data-reveal style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:16px;margin-bottom:clamp(28px,4vw,48px)">
      <span style="background:#f3e7e9;color:#8c1032;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:500">The studio</span>
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,4vw,60px);line-height:1.02;letter-spacing:-.03em;max-width:760px;text-wrap:balance">A calm, spotless space <span style="font-family:'Instrument Serif',serif;font-style:italic">near Hulimavu Metro</span></h2>
    </div>
    <div data-stagger :style="track">
      <div v-for="[id, alt] in studio" :key="id" :style="{ height: cardH }" style="position:relative;flex:0 0 78%;scroll-snap-align:start;border-radius:24px;overflow:hidden"><img data-zoom :src="u(id, 1800)" :alt="alt" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block"></div>
    </div>
  </section>

  <section id="treatments" data-screen-label="Treatments" style="padding:clamp(56px,8vw,120px) 0 0">
    <div data-reveal style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:20px;margin-bottom:clamp(28px,4vw,48px)">
      <div style="display:flex;flex-direction:column;gap:16px;max-width:640px">
        <span style="align-self:flex-start;background:#f3e7e9;color:#8c1032;border-radius:999px;padding:6px 14px;font-size:13px;font-weight:500">Our treatments</span>
        <h2 style="margin:0;font-weight:400;font-size:clamp(34px,4vw,60px);line-height:1.02;letter-spacing:-.03em">Care designed around <span style="font-family:'Instrument Serif',serif;font-style:italic">your smile goals</span></h2>
      </div>
      <p style="margin:0;max-width:380px;font-size:16px;line-height:1.6;color:#4d4346">From routine check-ups to full mouth rehabilitation — every plan is built around your oral health, comfort and budget.</p>
    </div>
    <div data-stagger :style="track">
      <a v-for="t in treatments" :key="t.num" href="#visit" class="h-card" :style="{ height: cardH }" style="display:flex;flex-direction:column;flex:0 0 78%;scroll-snap-align:start;border-radius:24px;overflow:hidden;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.05)">
        <div style="position:relative;flex:1;min-height:0;margin:8px 8px 0;border-radius:18px;overflow:hidden;background:#e9e2e3">
          <img :src="t.src" :alt="t.alt" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block">
          <div style="position:absolute;top:12px;left:12px;pointer-events:none;background:rgba(255,255,255,.92);border-radius:999px;padding:5px 11px;font-size:12px;font-weight:500;color:#8c1032">{{ t.num }}</div>
        </div>
        <div style="padding:16px 18px 18px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px">
          <div><div style="font-size:19px;font-weight:500;line-height:1.2;letter-spacing:-.01em">{{ t.name }}</div><div style="font-size:14px;color:#7a6f72;margin-top:4px">{{ t.desc }}</div></div>
          <span style="flex:none;width:36px;height:36px;border-radius:50%;background:#f3e7e9;color:#8c1032;display:grid;place-items:center">↗</span>
        </div>
      </a>
      <div :style="{ height: cardH }" style="flex:0 0 78%;scroll-snap-align:start;border-radius:24px;background:#8c1032;color:#fff;padding:28px;display:flex;flex-direction:column;justify-content:space-between">
        <div style="font-family:'Instrument Serif',serif;font-size:38px;line-height:1.05">Not sure what you need?</div>
        <div style="display:flex;flex-direction:column;gap:14px"><p style="margin:0;font-size:15px;line-height:1.55;opacity:.9">Book a check-up and Dr. Nandini will walk you through every option.</p><a :href="WA" style="align-self:flex-start;background:#fff;color:#8c1032;border-radius:999px;padding:11px 18px;font-size:14px;font-weight:500">Book a consultation</a></div>
      </div>
    </div>
  </section>

  <section id="visit" data-screen-label="Visit" style="padding:clamp(56px,8vw,120px) 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:16px">
    <div data-reveal style="background:#1a1416;color:#faf8f5;border-radius:clamp(24px,3vw,40px);padding:clamp(28px,4vw,56px);display:flex;flex-direction:column;gap:28px">
      <span style="align-self:flex-start;background:rgba(255,255,255,.1);border-radius:999px;padding:6px 14px;font-size:13px">Visit us</span>
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,4vw,58px);line-height:1.02;letter-spacing:-.03em">Conveniently located <span style="font-family:'Instrument Serif',serif;font-style:italic">in Hulimavu</span></h2>
      <div style="display:flex;flex-direction:column;gap:0">
        <div v-for="[label, value, href, extra] in contactRows" :key="label" style="border-top:1px solid rgba(255,255,255,.14);padding:16px 0;display:grid;grid-template-columns:90px minmax(0,1fr);gap:12px">
          <span style="font-size:13px;color:#a99ea1">{{ label }}</span>
          <a v-if="href" :href="href" :style="'font-size:15px;' + (extra || '')">{{ value }}</a>
          <span v-else :style="'font-size:15px;' + (label === 'Address' ? 'line-height:1.5;' : '') + (extra || '')">{{ value }}</span>
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto">
        <a :href="WA" class="h-bright" style="background:#8c1032;color:#fff;border-radius:999px;padding:12px 20px;font-size:14px">Book now</a>
        <a href="https://maps.google.com/?q=MS+Arcade+Pai+Layout+Hulimavu+Bengaluru" class="h-glass" style="background:rgba(255,255,255,.1);border-radius:999px;padding:12px 20px;font-size:14px">Get directions ↗</a>
      </div>
    </div>
    <div data-reveal :style="{ minHeight: mapH }" style="position:relative;border-radius:clamp(24px,3vw,40px);overflow:hidden;background:#e9e2e3"><iframe title="Map to K1 Danta Studio" src="https://maps.google.com/maps?q=Hulimavu%20Metro%20Station%2C%20Bannerghatta%20Road%2C%20Bengaluru&z=16&output=embed" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;border:0"></iframe></div>
  </section>

  <section data-screen-label="CTA" style="padding:clamp(56px,8vw,120px) 0">
    <div data-reveal style="background:#8c1032;color:#fff;border-radius:clamp(24px,3vw,40px);padding:clamp(40px,7vw,96px) clamp(24px,4vw,56px);text-align:center;display:flex;flex-direction:column;align-items:center;gap:28px">
      <h2 style="margin:0;font-weight:400;font-size:clamp(34px,5vw,76px);line-height:1;letter-spacing:-.035em;max-width:900px;text-wrap:balance">Your next step toward a <span style="font-family:'Instrument Serif',serif;font-style:italic">healthier, more confident</span> smile</h2>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px">
        <a :href="WA" style="background:#fff;color:#8c1032;border-radius:999px;padding:13px 24px;font-size:15px;font-weight:500">Book Now</a>
        <a href="tel:8792885556" class="h-ghost" style="border:1px solid rgba(255,255,255,.4);border-radius:999px;padding:13px 24px;font-size:15px">+91 87928 85556</a>
      </div>
    </div>
  </section>
</main>

<footer style="border-top:1px solid rgba(0,0,0,.08)">
  <div style="max-width:1400px;margin:0 auto;padding:clamp(40px,5vw,64px) clamp(16px,3vw,40px) 28px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:32px">
    <div style="display:flex;flex-direction:column;gap:12px"><img src="/assets/k1-logo.png" alt="K1 Danta Studio — Your smile, our signature" style="width:170px;mix-blend-mode:multiply"></div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:15px"><span style="font-size:13px;color:#7a6f72">Explore</span><a v-for="[href, label] in navLinks.slice(0, 4)" :key="href" :href="href">{{ label }}</a></div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:15px"><span style="font-size:13px;color:#7a6f72">Contact</span><a href="tel:8792885556">8792885556</a><a href="mailto:k1dantastudio@gmail.com">k1dantastudio@gmail.com</a><a :href="WA">WhatsApp</a></div>
    <div style="display:flex;flex-direction:column;gap:10px;font-size:15px"><span style="font-size:13px;color:#7a6f72">Address</span><span style="line-height:1.5;color:#4d4346">#76/1, MS Arcade, Above Bodycraft, Pai Layout, Hulimavu, Bannerghatta Road, Bengaluru, 560076</span></div>
  </div>
  <div style="max-width:1400px;margin:0 auto;padding:18px clamp(16px,3vw,40px) 28px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;font-size:13px;color:#7a6f72;border-top:1px solid rgba(0,0,0,.06)">
    <span>© 2026 K1 Danta Studio. All rights reserved.</span><span>Dr. Nandini N</span>
  </div>
</footer>
</div>
</template>
