export const palettes = {
  light: {
    canvas: '#F7F8FA', surface: '#FFFFFF', text: '#151925', muted: '#535D6F', line: '#DCE0E8',
    primary: '#5148E5', onPrimary: '#FFFFFF', tint: '#EBE9FF', teal: '#0F766E',
    success: '#146547', successSurface: '#E2F4EB', error: '#A5353D', errorSurface: '#FCECEE',
    plate: '#E9E5DE', plateLine: '#D8CDC0', hero: '#202039', heroText: '#FFFFFF', heroMuted: '#D4D0EC'
  },
  dark: {
    canvas: '#0D1017', surface: '#181D27', text: '#F3F5FA', muted: '#AAB4C6', line: '#353D4C',
    primary: '#A9A4FF', onPrimary: '#16133A', tint: '#282543', teal: '#5EEAD4',
    success: '#96E8C5', successSurface: '#17352C', error: '#FFB4B9', errorSurface: '#3D242B',
    plate: '#24252B', plateLine: '#3D3A3A', hero: '#24213F', heroText: '#FFFFFF', heroMuted: '#DED9F6'
  }
} as const;

export const space = { xs: 4, sm: 8, md: 12, base: 16, inset: 20, lg: 24, xl: 32, xxl: 48 };
export const radius = { control: 14, card: 20, feature: 26 };
