import { theme, type ThemeConfig } from 'antd';

// Paleta sacada del póster de la Edición Especial de 1997.
// Los cinco colores base son los del póster; el resto son tonos derivados
// para superficies y textos, porque varios de los base no dan contraste
// suficiente como color de texto sobre el negro.
export const palette = {
  // base del póster
  fireBrick: '#b13214',
  peru: '#d7935e',
  darkSlateBlue: '#5b54a0',
  black: '#0e090c',
  sienna: '#6e3430',

  // derivados
  peruHover: '#e4a978',
  surface: '#1a1114',
  surfaceRaised: '#231719',
  border: '#3a2427',
  text: '#f3e7da',
  textMuted: '#b8a496',
  // Fire Brick tal cual no se lee como texto sobre negro (3:1), uso una versión más clara
  danger: '#e8664a',
} as const;

export const appTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  cssVar: { key: 'archivo' },
  token: {
    colorPrimary: palette.peru,
    colorInfo: palette.darkSlateBlue,
    colorLink: palette.peru,
    colorError: palette.danger,
    colorBgBase: palette.black,
    colorBgContainer: palette.surface,
    colorBgElevated: palette.surfaceRaised,
    colorBorder: palette.border,
    colorBorderSecondary: palette.border,
    colorTextBase: palette.text,
    colorTextSecondary: palette.textMuted,
    borderRadius: 12,
    fontFamily: 'var(--font-body), system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  components: {
    Button: {
      // sobre el Peru el texto negro da 7.7:1, el blanco no alcanza
      primaryColor: palette.black,
      fontWeight: 600,
    },
    Modal: {
      contentBg: palette.surface,
      headerBg: palette.surface,
    },
    Tag: {
      defaultBg: palette.surfaceRaised,
    },
  },
};
