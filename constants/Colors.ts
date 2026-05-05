export const Colors = {
  primary: '#FFE600',
  primaryDark: '#CCBA00',
  secondary: '#2D73F5',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  text: {
    primary: '#333333',
    secondary: '#666666',
    disabled: '#AAAAAA',
    inverse: '#FFFFFF',
  },
  border: '#E0E0E0',
  error: '#D32F2F',
  success: '#388E3C',
  warning: '#F57C00',
} as const;

export type ColorKey = keyof typeof Colors;
