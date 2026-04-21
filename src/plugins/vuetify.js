import { createVuetify } from 'vuetify'
import 'vuetify/styles'

export default createVuetify({
  theme: {
    defaultTheme: 'carryit',
    themes: {
      carryit: {
        dark: false,
        colors: {
          background: '#FBF7F6',
          surface: '#FFFFFF',
          primary: '#E5484D',
          'primary-darken-1': '#D03A3F',
          secondary: '#C47A3A',
          error: '#A8443A',
          info: '#3E6B8E',
          success: '#2FB567',
          warning: '#B8823A',
        },
      },
    },
  },
})
