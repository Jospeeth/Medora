export const palettes = {
  light: {
    canvas: '#F4F5F9', surface: '#FFFFFF', text: '#151925', muted: '#535D6F', line: '#DCE0E8',
    primary: '#5148E5', onPrimary: '#FFFFFF', tint: '#EBE9FF', teal: '#0F766E',
    success: '#146547', successSurface: '#E2F4EB', error: '#A5353D', errorSurface: '#FCECEE',
    plate: '#E9E5DE', plateLine: '#D8CDC0', hero: '#211F40', heroText: '#FFFFFF', heroMuted: '#D4D0EC'
  },
  dark: {
    canvas: '#0D1017', surface: '#181D27', text: '#F3F5FA', muted: '#AAB4C6', line: '#353D4C',
    primary: '#A9A4FF', onPrimary: '#16133A', tint: '#282543', teal: '#5EEAD4',
    success: '#96E8C5', successSurface: '#17352C', error: '#FFB4B9', errorSurface: '#3D242B',
    plate: '#24252B', plateLine: '#3D3A3A', hero: '#24213F', heroText: '#FFFFFF', heroMuted: '#DED9F6'
  }
} as const;

export const space = { xs: 4, sm: 8, md: 12, base: 16, inset: 20, lg: 24, xl: 32, xxl: 48 };
export const radius = { control: 12, card: 16, feature: 24, floating: 24 };

export const interaction = { target: 44, fade: 180, largeTextScale: 1.6 };
export const typography = {
  display: { fontSize: 36, fontWeight: '700', letterSpacing: -1.2 },
  title: { fontSize: 28, fontWeight: '700', letterSpacing: -0.6 },
  heading: { fontSize: 17, fontWeight: '600' },
  body: { fontSize: 17 },
  small: { fontSize: 14 },
  eyebrow: { fontSize: 12, fontWeight: '600', letterSpacing: 0.8 }
} as const;
