import { watch } from 'vue'
import { defineStore } from 'pinia'

type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'atlas-theme'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    mode: 'light' as ThemeMode,
    initialized: false,
  }),
  getters: {
    isDark: (state) => state.mode === 'dark',
    label: (state) => (state.mode === 'dark' ? 'Dark Mode' : 'Light Mode'),
  },
  actions: {
    applyTheme() {
      document.documentElement.dataset.theme = this.mode
    },
    initialize() {
      if (this.initialized) return

      const savedTheme = localStorage.getItem(STORAGE_KEY)
      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.mode = savedTheme
      }

      this.applyTheme()
      this.initialized = true

      watch(
        () => this.mode,
        (value) => {
          this.applyTheme()
          localStorage.setItem(STORAGE_KEY, value)
        },
      )
    },
    toggleTheme() {
      this.mode = this.mode === 'light' ? 'dark' : 'light'
    },
  },
})
