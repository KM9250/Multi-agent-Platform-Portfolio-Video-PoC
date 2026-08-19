export const tokens = {
  background: '#0b0e13',
  surface: '#141922',
  textPrimary: '#f2f5f8',
  textSecondary: '#9aa6b5',
  accent: '#62a8ff',
  privatePlaneAccent: '#b98cff',
  border: '#303947',
  spacing: {xs: 8, sm: 16, md: 28, lg: 48, xl: 80},
  radius: {sm: 10, md: 18, lg: 26},
  fontSize: {small: 24, body: 32, label: 20, heading: 52, display: 78},
} as const;

export const baseScene: React.CSSProperties = {
  backgroundColor: tokens.background,
  color: tokens.textPrimary,
  fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  padding: '72px 112px',
};
