import { Text, View } from 'react-native';

import { Card, formatTime, LinePill, minutesUntil, StatusBadge, transportStyles, useTransportColors } from '@/components/transport-ui';
import type { Departure } from '@/services/api';

export function DepartureCard({ departure }: { departure: Departure }) {
  const colors = useTransportColors();

  return (
    <Card>
      <View style={transportStyles.between}>
        <LinePill name={departure.lineName} color={departure.lineColor} />
        <Text style={[transportStyles.cardTitle, { color: colors.tint }]}>dans {minutesUntil(departure.expectedAt)} min</Text>
      </View>
      <Text style={[transportStyles.strong, { color: colors.text }]}>Direction {departure.destination}</Text>
      <View style={transportStyles.between}>
        <Text style={{ color: colors.muted }}>{formatTime(departure.expectedAt)} - retard {departure.delayMinutes} min</Text>
        <StatusBadge status={departure.status} />
      </View>
    </Card>
  );
}
