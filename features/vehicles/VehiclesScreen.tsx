import { FlatList, ScrollView, Text, View } from 'react-native';

import { Button, Chip, EmptyState, formatTime, readableType, Screen, Title, transportStyles, useTransportColors } from '@/components/transport-ui';
import { transportTypeFilters } from '@/constants/transport';
import { VehicleCard } from './components/VehicleCard';
import { useVehicles } from './hooks/useVehicles';

export default function VehiclesScreen() {
  const colors = useTransportColors();
  const vehicles = useVehicles();

  return (
    <Screen>
      <FlatList
        data={vehicles.vehicles}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={transportStyles.list}
        ListHeaderComponent={(
          <View style={{ gap: 10 }}>
            <Title action={<Button label="Rafraichir" icon="refresh" variant="secondary" onPress={vehicles.load} />}>
              Vehicules
            </Title>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={transportStyles.row}>
              {transportTypeFilters.map((filter) => (
                <Chip key={filter || 'all'} label={filter ? readableType(filter) : 'Tous'} selected={vehicles.type === filter} onPress={() => vehicles.setType(filter)} />
              ))}
            </ScrollView>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={transportStyles.row}>
              <Chip label="Toutes lignes" selected={!vehicles.lineId} onPress={() => vehicles.setLineId('')} />
              {vehicles.lines.map((line) => (
                <Chip key={line.id} label={line.name} selected={vehicles.lineId === line.id} onPress={() => vehicles.setLineId(line.id)} />
              ))}
            </ScrollView>
            {vehicles.updatedAt ? <Text style={{ color: colors.muted }}>Mis a jour a {formatTime(vehicles.updatedAt)}</Text> : null}
          </View>
        )}
        ListEmptyComponent={<EmptyState title="Aucun vehicule" />}
        renderItem={({ item }) => <VehicleCard vehicle={item} />}
      />
    </Screen>
  );
}
