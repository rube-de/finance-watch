import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Settings, ThemeType } from '@/types'

interface SettingsState extends Settings {
  // Actions
  setTheme: (theme: ThemeType) => void
  setBaseCurrency: (currency: string) => void
  setLanguage: (language: string) => void
  setDateFormat: (format: Settings['dateFormat']) => void
  setNotificationSetting: (key: keyof Settings['notifications'], value: boolean) => void
  setPrivacySetting: (key: keyof Settings['privacy'], value: boolean | number) => void
  setDataManagementSetting: (key: keyof Settings['dataManagement'], value: boolean | string) => void
  resetSettings: () => void
}

const defaultSettings: Settings = {
  theme: 'system',
  language: 'en',
  baseCurrency: 'USD',
  dateFormat: 'MM/DD/YYYY',
  notifications: {
    transactions: true,
    budgetAlerts: true,
    billReminders: false,
    weeklySummary: false,
  },
  privacy: {
    autoLock: true,
    sessionTimeout: 30,
  },
  dataManagement: {
    autoBackup: true,
    backupLocation: '',
  },
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      // Initial state from defaults
      ...defaultSettings,

      // Actions
      setTheme: (theme) => {
        set({ theme })
        
        // Apply theme to document immediately
        const root = document.documentElement
        if (theme === 'dark') {
          root.classList.add('dark')
        } else if (theme === 'light') {
          root.classList.remove('dark')
        } else {
          // System theme - check user's preference
          const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
          if (prefersDark) {
            root.classList.add('dark')
          } else {
            root.classList.remove('dark')
          }
        }
      },

      setBaseCurrency: (baseCurrency) => {
        set({ baseCurrency })
      },

      setLanguage: (language) => {
        set({ language })
      },

      setDateFormat: (dateFormat) => {
        set({ dateFormat })
      },

      setNotificationSetting: (key, value) => {
        set((state) => ({
          notifications: {
            ...state.notifications,
            [key]: value,
          },
        }))
      },

      setPrivacySetting: (key, value) => {
        set((state) => ({
          privacy: {
            ...state.privacy,
            [key]: value,
          },
        }))
      },

      setDataManagementSetting: (key, value) => {
        set((state) => ({
          dataManagement: {
            ...state.dataManagement,
            [key]: value,
          },
        }))
      },

      resetSettings: () => {
        set(defaultSettings)
      },
    }),
    {
      name: 'finance-watch-settings',
      // Only persist the settings values, not the action functions
      partialize: (state) => ({
        theme: state.theme,
        language: state.language,
        baseCurrency: state.baseCurrency,
        dateFormat: state.dateFormat,
        notifications: state.notifications,
        privacy: state.privacy,
        dataManagement: state.dataManagement,
      }),
      // Apply theme on hydration
      onRehydrateStorage: () => (state) => {
        if (state?.theme) {
          const root = document.documentElement
          if (state.theme === 'dark') {
            root.classList.add('dark')
          } else if (state.theme === 'light') {
            root.classList.remove('dark')
          } else {
            // System theme - check user's preference
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
            if (prefersDark) {
              root.classList.add('dark')
            } else {
              root.classList.remove('dark')
            }
          }
        }
      },
    }
  )
)