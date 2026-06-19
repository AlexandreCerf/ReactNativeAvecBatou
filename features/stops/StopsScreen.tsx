import { FlatList, ScrollView, Text, View } from 'react-native';

import { StopPicker } from '@/components/StopPicker';
import { Button, EmptyState, Screen, Title, transportStyles, useTransportColors } from '@/components/transport-ui';
import { DepartureCard } from './components/DepartureCard';
import { IncidentCard } from './components/IncidentCard';
import { useStops } from './hooks/useStops';

export default function StopsScreen() {
  const colors = useTransportColors();
  const stops = useStops();

  if (stops.selected) {
    return (
      <Screen>
        <FlatList
          data={stops.departures}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={transportStyles.list}
          ListHeaderComponent={(
            <View>
              <Button label="Retour aux arrets" icon="arrow-back" variant="secondary" onPress={() => stops.setSelected(null)} />
              <Text style={[transportStyles.cardTitle, { color: colors.text, marginVertical: 12 }]}>{stops.selected.name}</Text>
              {stops.incidents.map((incident) => <IncidentCard key={incident.id} incident={incident} />)}
            </View>
          )}
          ListEmptyComponent={<EmptyState title="Aucun passage" />}
          renderItem={({ item }) => <DepartureCard departure={item} />}
        />
      </Screen>
    );
  }

  return (
    <Screen>
      <ScrollView
        contentContainerStyle={transportStyles.list}
      >
        <Title>Selectionner un arret</Title>
        <StopPicker
          label={null}
          stops={stops.stops}
          value={stops.selected}
          onSelect={stops.openStop}
          onUseLocation={stops.openNearestStop}
        />
        <EmptyState title="Choisis un arret pour voir les prochains passages" />
      </ScrollView>
    </Screen>
  );
}
