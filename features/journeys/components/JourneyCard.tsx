import { StyleSheet, Text, View } from 'react-native';

import { Card, formatTime, LinePill, readableType, transportStyles, useTransportColors } from '@/components/transport-ui';
import type { Journey } from '@/services/api';

type Props = {
  journey: Journey;
};

export function JourneyCard({ journey }: Props) {
  const colors = useTransportColors();

  return (
    <Card>
      <View style={transportStyles.between}>
        <Text style={[transportStyles.cardTitle, { color: colors.text }]}>{journey.totalDurationMinutes} min</Text>
        <Text style={{ color: colors.muted }}>{formatTime(journey.departureAt)} - {formatTime(journey.arrivalAt)}</Text>
      </View>
      <Text style={{ color: colors.muted }}>{journey.transfers} correspondance(s)</Text>
      {journey.legs.map((leg) => (
        <View key={`${journey.id}-${leg.order}`} style={[styles.leg, { borderColor: colors.border }]}>
          <LinePill name={leg.lineName} color={leg.lineColor} />
          <Text style={[transportStyles.strong, { color: colors.text }]}>{leg.from.stopName} vers {leg.to.stopName}</Text>
          <Text style={{ color: colors.muted }}>
            {readableType(leg.type)} - {formatTime(leg.departureAt)} - {leg.intermediateStops.length} arret(s) intermediaire(s)
          </Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  leg: {
    borderLeftWidth: 3,
    gap: 6,
    paddingLeft: 10
  }
});
