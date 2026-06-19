import { Platform } from 'react-native';

const tintColorLight = '#0E7490';
const tintColorDark = '#22D3EE';

export const Colors = {
  light: {
    text: '#0F172A',
    background: '#F8FAFC',
    surface: '#FFFFFF',
    elevated: '#EEF2F7',
    tint: tintColorLight,
    icon: '#64748B',
    tabIconDefault: '#64748B',
    tabIconSelected: tintColorLight,
    borderInput: '#DDE3EA',
    border: '#DDE3EA',
    muted: '#64748B',
    danger: '#DC2626',
    warning: '#D97706',
    success: '#15803D',
    primaryText: '#FFFFFF'
  },
  dark: {
    text: '#F8FAFC',
    background: '#111827',
    surface: '#1F2937',
    elevated: '#273449',
    tint: tintColorDark,
    icon: '#CBD5E1',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: tintColorDark,
    borderInput: '#3B475A',
    border: '#3B475A',
    muted: '#CBD5E1',
    danger: '#F87171',
    warning: '#FBBF24',
    success: '#4ADE80',
    primaryText: '#082F49'
  }
};

export const TransportTypes: Record<string, string> = {
  metro: 'Metro',
  bus: 'Bus',
  tram: 'Tram',
  rer: 'RER'
};

export const StatusLabels: Record<string, string> = {
  on_time: "A l'heure",
  delayed: 'Retarde',
  cancelled: 'Supprime'
};

export const StatusColors: Record<string, string> = {
  on_time: '#16A34A',
  delayed: '#F59E0B',
  cancelled: '#EF4444'
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace'
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace'
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace"
  }
});
