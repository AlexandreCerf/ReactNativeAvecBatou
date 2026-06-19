import { Text } from 'react-native';

import { Card, LinePill, transportStyles, useTransportColors } from '@/components/transport-ui';
import type { Incident } from '@/services/api';

export function IncidentCard({ incident }: { incident: Incident }) {
  const colors = useTransportColors();

  return (
    <Card>
      <LinePill name={incident.lineName} color={incident.lineColor} />
      <Text style={[transportStyles.strong, { color: colors.text }]}>{incident.title}</Text>
      <Text style={{ color: colors.muted }}>{incident.description}</Text>
    </Card>
  );
}
