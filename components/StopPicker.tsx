import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import type { Stop } from '@/services/api';
import { useTransportColors } from './transport-ui';

const visibleSuggestionCount = 5;
const suggestionHeight = 44;

type Props = {
  label: string | null;
  stops: Stop[];
  value: Stop | null;
  onSelect: (stop: Stop) => void;
  onUseLocation: () => void;
};

export function StopPicker({ label, stops, value, onSelect, onUseLocation }: Props) {
  const colors = useTransportColors();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(value?.name ?? '');

  useEffect(() => {
    setQuery(value?.name ?? '');
  }, [value?.id, value?.name]);

  const filteredStops = stops.filter((stop) =>
    stop.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  const selectStop = (stop: Stop) => {
    onSelect(stop);
    setQuery(stop.name);
    setOpen(false);
  };

  return (
    <View style={styles.picker}>
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      <View style={[styles.inputRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <TextInput
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            setOpen(true);
          }}
          onFocus={() => {
            setQuery('');
            setOpen(true);
          }}
          placeholder="Rechercher un arret"
          placeholderTextColor={colors.muted}
          style={[styles.searchInput, { color: colors.text }]}
        />
        <Pressable style={[styles.locationButton, { borderColor: colors.border }]} onPress={onUseLocation}>
          <Ionicons name="locate-outline" size={20} color={colors.tint} />
        </Pressable>
      </View>
      {open ? (
        <View style={[styles.menu, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <ScrollView nestedScrollEnabled keyboardShouldPersistTaps="handled">
            {filteredStops.map((stop) => (
              <Pressable key={stop.id} style={styles.menuItem} onPress={() => selectStop(stop)}>
                <Text style={{ color: colors.text }}>{stop.name}</Text>
              </Pressable>
            ))}
            {!filteredStops.length ? (
              <View style={styles.menuItem}>
                <Text style={{ color: colors.muted }}>Aucun arret trouve</Text>
              </View>
            ) : null}
          </ScrollView>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  picker: {
    gap: 6
  },
  label: {
    fontSize: 13,
    fontWeight: '800'
  },
  inputRow: {
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    minHeight: 48,
    overflow: 'hidden'
  },
  locationButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    borderLeftWidth: 1,
    justifyContent: 'center',
    width: 48
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
    minHeight: 44,
    paddingHorizontal: 12
  },
  menu: {
    borderRadius: 8,
    borderWidth: 1,
    maxHeight: visibleSuggestionCount * suggestionHeight,
    overflow: 'hidden'
  },
  menuItem: {
    justifyContent: 'center',
    minHeight: suggestionHeight,
    paddingHorizontal: 12,
    paddingVertical: 10
  }
});
