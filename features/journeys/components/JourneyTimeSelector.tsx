import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { Chip, transportStyles, useTransportColors } from '@/components/transport-ui';

type PickerMode = 'date' | 'time';

type Props = {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
  onQuickDate: (minutes: number) => void;
};

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat('fr-FR', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}

export function JourneyTimeSelector({ selectedDate, onDateChange, onQuickDate }: Props) {
  const colors = useTransportColors();
  const [visiblePicker, setVisiblePicker] = useState<PickerMode | null>(null);

  const updateDate = (_event: DateTimePickerEvent, date?: Date) => {
    if (Platform.OS === 'android') {
      setVisiblePicker(null);
    }
    if (date) {
      onDateChange(date);
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={[styles.dateValue, { color: colors.text }]}>{formatDateTime(selectedDate)}</Text>
      <View style={transportStyles.row}>
        <Pressable style={[styles.pickerButton, { borderColor: colors.border }]} onPress={() => setVisiblePicker('date')}>
          <Text style={[styles.pickerButtonText, { color: colors.tint }]}>Jour</Text>
        </Pressable>
        <Pressable style={[styles.pickerButton, { borderColor: colors.border }]} onPress={() => setVisiblePicker('time')}>
          <Text style={[styles.pickerButtonText, { color: colors.tint }]}>Heure</Text>
        </Pressable>
      </View>

      {visiblePicker ? (
        <DateTimePicker
          value={selectedDate}
          mode={visiblePicker}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          minimumDate={new Date()}
          onChange={updateDate}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 14
  },
  dateBox: {
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 12
  },
  dateValue: {
    fontSize: 18,
    fontWeight: '900'
  },
  pickerButton: {
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10
  },
  pickerButtonText: {
    fontWeight: '900'
  }
});
