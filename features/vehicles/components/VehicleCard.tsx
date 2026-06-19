import { Text, View } from 'react-native';

import { Card, LinePill, StatusBadge, transportStyles, TypeIcon, useTransportColors } from '@/components/transport-ui';
import type { Vehicle } from '@/services/api';

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  const colors = useTransportColors();

  return (
    <Card>
      <View style={transportStyles.between}>
        <View style={transportStyles.row}>
          <TypeIcon type={vehicle.type} color={vehicle.lineColor} />
          <LinePill name={vehicle.lineName} color={vehicle.lineColor} />
        </View>
        <StatusBadge status={vehicle.status} />
      </View>
      <Text style={[transportStyles.strong, { color: colors.text }]}>Direction {vehicle.destination}</Text>
      <Text style={{ color: colors.muted }}>Prochain arret: {vehicle.nextStopName} - affluence {vehicle.occupancy}</Text>
    </Card>
  );
}
