const sharedColors = {
  azureRadiance: '#007AFF',
  limedSpruce: '#38434D',
  cornflowerBlue: '#6366F1',
  astral: '#2E78B7',
  gold: '#E3B53C',
  inputBackground: '#1E1E1E',
  placeholder: '#8E8E93',
  divider: '#2C2C2E',
  facebook: '#1877F2',
  google: '#FFFFFF',
} as const;

export const lightTheme = {
  colors: {
    ...sharedColors,
    typography: '#000000',
    background: '#ffffff',
  },
  margins: {
    sm: 2,
    md: 4,
    lg: 8,
    xl: 12,
  },
} as const;

export const darkTheme = {
  colors: {
    ...sharedColors,
    typography: '#ffffff',
    background: '#000000',
  },
  margins: {
    sm: 2,
    md: 4,
    lg: 8,
    xl: 12,
  },
} as const;
