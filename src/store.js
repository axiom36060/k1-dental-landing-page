import { defineStore } from 'pinia'

// Same breakpoints as the design's renderVals(): narrow < 960, phone < 640.
export const useUi = defineStore('ui', {
  state: () => ({ w: window.innerWidth, menuOpen: false }),
  getters: {
    narrow: (s) => s.w < 960,
    phone: (s) => s.w < 640,
    showMenu() { return this.narrow && this.menuOpen },
  },
  actions: {
    toggleMenu() { this.menuOpen = !this.menuOpen },
  },
})
