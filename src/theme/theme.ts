import { theme, type ThemeConfig } from 'antd';

// Paleta pensada alrededor del amarillo de los créditos de apertura.
// El amarillo solo se usa para CTAs principales y acentos, el resto es neutro
// para no cansar la vista.
export const palette = {
  yellow: '#ffe81f',
  yellowHover: '#fff176',
  background: '#07080c',
  surface: '#10131b',
  surfaceRaised: '#161a24',
  border: '#232838',
  text: '#ece9df',
  textMuted: '#9aa0ae',
  danger: '#ff6b6b',
} as const;

export const appTheme: ThemeConfig = {
  algorithm: theme.darkAlgorithm,
  cssVar: { key: 'archivo' },
  token: {
    colorPrimary: palette.yellow,
    colorInfo: palette.yellow,
    colorError: palette.danger,
    colorBgBase: palette.background,
    colorBgContainer: palette.surface,
    colorBgElevated: palette.surfaceRaised,
    colorBorder: palette.border,
    colorBorderSecondary: palette.border,
    colorTextBase: palette.text,
    colorTextSecondary: palette.textMuted,
    borderRadius: 10,
    fontFamily: 'var(--font-body), system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  components: {
    Button: {
      // con fondo amarillo el texto blanco no pasa contraste, va oscuro
      primaryColor: '#111',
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
