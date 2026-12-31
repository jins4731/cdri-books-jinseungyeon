export const theme = {
  colors: {
    primary: '#4880EE',
    red: '#E84118',
    gray: '#DADADA',
    lightGray: '#F2F4F6',
    white: '#FFFFFF',
    black: '#222222',
    textTitle: '#1A1E27',
    textPrimary: '#353C49',
    textSecondary: '#6D7582',
    textSubtitle: '#8D94A0',
    divider: '#D2D6DA',
    shadow: 'rgba(151, 151, 151, 0.15)',
  },
  typography: {
    title1: 'font-size: 24px; font-weight: 700; line-height: 24px;',
    title2: 'font-size: 22px; font-weight: 700; line-height: 24px;',
    title3: 'font-size: 18px; font-weight: 700; line-height: 18px;',
    body1: 'font-size: 20px; font-weight: 500; line-height: 20px;',
    body2: 'font-size: 14px; font-weight: 500; line-height: 14px;',
    body2Bold: 'font-size: 14px; font-weight: 700; line-height: 14px;',
    caption: 'font-size: 16px; font-weight: 500; line-height: 16px;',
    small: 'font-size: 10px; font-weight: 500; line-height: 10px;',
  },
  layout: {
    contentWidth: '960px',
  },
} as const;

export type AppTheme = typeof theme;
