import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import type { PropsWithChildren, ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View
} from 'react-native';

import { Colors, StatusColors, StatusLabels, TransportTypes } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export function useTransportColors() {
  const scheme = useColorScheme() ?? 'light';
  return Colors[scheme];
}

export function Screen({ children }: PropsWithChildren) {
  const colors = useTransportColors();
  return <View style={[styles.screen, { backgroundColor: colors.background }]}>{children}</View>;
}

export function Title({ children, action }: PropsWithChildren<{ action?: ReactNode }>) {
  const colors = useTransportColors();
  return (
    <View style={styles.titleRow}>
      <Text style={[styles.title, { color: colors.text }]}>{children}</Text>
      {action}
    </View>
  );
}

export function Button({
  label,
  icon,
  onPress,
  variant = 'primary'
}: {
  label: string;
  icon?: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}) {
  const colors = useTransportColors();
  const primary = variant === 'primary';
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          opacity: pressed ? 0.82 : 1,
          backgroundColor: primary ? colors.tint : colors.elevated,
          borderColor: primary ? colors.tint : colors.border
        }
      ]}>
      {icon ? <Ionicons name={icon} size={18} color={primary ? colors.primaryText : colors.text} /> : null}
      <Text style={[styles.buttonText, { color: primary ? colors.primaryText : colors.text }]}>{label}</Text>
    </Pressable>
  );
}

export function Field({
  label,
  error,
  ...props
}: TextInputProps & { label: string; error?: string }) {
  const colors = useTransportColors();
  return (
    <View style={styles.fieldWrap}>
      <Text style={[styles.fieldLabel, { color: colors.muted }]}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.muted}
        style={[
          styles.input,
          {
            color: colors.text,
            backgroundColor: colors.surface,
            borderColor: error ? colors.danger : colors.border
          }
        ]}
        {...props}
      />
      {error ? <Text style={[styles.error, { color: colors.danger }]}>{error}</Text> : null}
    </View>
  );
}

export function Card({ children, onPress }: PropsWithChildren<{ onPress?: () => void }>) {
  const colors = useTransportColors();
  const content = (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {children}
    </View>
  );
  return onPress ? <Pressable onPress={onPress}>{content}</Pressable> : content;
}

export function Chip({
  label,
  selected,
  onPress
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  const colors = useTransportColors();
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.chip,
        {
          backgroundColor: selected ? colors.tint : colors.surface,
          borderColor: selected ? colors.tint : colors.border
        }
      ]}>
      <Text style={[styles.chipText, { color: selected ? colors.primaryText : colors.text }]}>{label}</Text>
    </Pressable>
  );
}

export function LinePill({ name, color }: { name: string; color: string }) {
  return (
    <View style={[styles.linePill, { backgroundColor: color }]}>
      <Text style={styles.linePillText}>{name}</Text>
    </View>
  );
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <View style={[styles.statusBadge, { backgroundColor: StatusColors[status] || '#64748B' }]}>
      <Text style={styles.statusText}>{StatusLabels[status] || status}</Text>
    </View>
  );
}

export function TypeIcon({ type, color, size = 20 }: { type: string; color: string; size?: number }) {
  const names: Record<string, keyof typeof MaterialCommunityIcons.glyphMap> = {
    metro: 'subway-variant',
    bus: 'bus',
    tram: 'tram',
    rer: 'train'
  };
  return <MaterialCommunityIcons name={names[type] || 'map-marker-path'} size={size} color={color} />;
}

export function EmptyState({ title }: { title: string }) {
  const colors = useTransportColors();
  return (
    <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Ionicons name="alert-circle-outline" size={26} color={colors.muted} />
      <Text style={[styles.strong, { color: colors.text }]}>{title}</Text>
    </View>
  );
}

export function minutesUntil(isoDate: string) {
  return Math.max(0, Math.round((new Date(isoDate).getTime() - Date.now()) / 60000));
}

export function formatTime(isoDate: string) {
  return new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit' }).format(new Date(isoDate));
}

export function readableType(type: string) {
  return TransportTypes[type] || type;
}

export const transportStyles = StyleSheet.create({
  scroll: {
    gap: 14,
    padding: 16,
    paddingBottom: 30
  },
  list: {
    gap: 10,
    padding: 16,
    paddingBottom: 30
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8
  },
  between: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between'
  },
  strong: {
    fontSize: 15,
    fontWeight: '800'
  },
  muted: {
    fontSize: 14
  },
  cardTitle: {
    fontSize: 21,
    fontWeight: '900'
  }
});

const styles = StyleSheet.create({
  screen: {
    flex: 1
  },
  titleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12
  },
  title: {
    fontSize: 24,
    fontWeight: '900'
  },
  button: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    minHeight: 46,
    paddingHorizontal: 14
  },
  buttonText: {
    fontSize: 15,
    fontWeight: '800'
  },
  fieldWrap: {
    gap: 6
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700'
  },
  input: {
    borderRadius: 8,
    borderWidth: 1,
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 12
  },
  error: {
    fontSize: 12,
    fontWeight: '700'
  },
  card: {
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    marginBottom: 10,
    padding: 14
  },
  chip: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: 9
  },
  chipText: {
    fontWeight: '800'
  },
  linePill: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 5
  },
  linePillText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900'
  },
  statusBadge: {
    alignSelf: 'flex-start',
    borderRadius: 6,
    paddingHorizontal: 9,
    paddingVertical: 5
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '900'
  },
  empty: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    gap: 8,
    padding: 22
  },
  strong: {
    fontSize: 16,
    fontWeight: '800'
  }
});
