import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const customTheme = {
  dark: false,
  colors: {
    primary: '#111827',
    secondary: '#D4A843',
    accent: '#D4A843',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    'on-primary': '#FFFFFF',
    'on-secondary': '#111827',
    info: '#111827',
    success: '#111827',
    warning: '#D4A843',
    error: '#111827',
  },
}

export default createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'customTheme',
    themes: { customTheme },
  },
  defaults: {
    VBtn: { rounded: 'xs' },
    VCard: { rounded: 'xs', elevation: 0 },
    VChip: { rounded: 'xs' },
    VTextField: { variant: 'outlined', density: 'comfortable', rounded: 'xs' },
    VTextarea: { variant: 'outlined', density: 'comfortable', rounded: 'xs' },
    VSelect: { variant: 'outlined', density: 'comfortable', rounded: 'xs' },
    VExpansionPanel: { rounded: 'xs' },
  },
})
