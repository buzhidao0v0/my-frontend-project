// Theme color definitions - pure data, no CSS variables
// Used to generate inline styles at runtime

export interface ThemeColors {
  bg: string
  surface: string
  surfaceElevated: string
  surfaceContainer: string
  surfaceContainerHigh: string
  border: string
  borderHover: string
  text: string
  textMuted: string
  primary: string
  primaryText: string
  primaryContainer: string
  onPrimaryContainer?: string
  secondary: string
  secondaryContainer: string
  radius: string
  shadow: string
  font: string
}

const linear: ThemeColors = {
  bg: '#000000',
  surface: '#0a0a0a',
  surfaceElevated: '#111111',
  surfaceContainer: '#1a1a1a',
  surfaceContainerHigh: '#222222',
  border: 'rgba(255,255,255,0.1)',
  borderHover: 'rgba(255,255,255,0.25)',
  text: '#ffffff',
  textMuted: '#a3a3a3',
  primary: '#ffffff',
  primaryText: '#000000',
  primaryContainer: 'rgba(255,255,255,0.1)',
  secondary: '#a3a3a3',
  secondaryContainer: 'rgba(255,255,255,0.08)',
  radius: '8px',
  shadow: '0 4px 20px rgba(0,0,0,0.5)',
  font: "'Inter', sans-serif"
}

export function getThemeColors(): ThemeColors {
  return linear
}
