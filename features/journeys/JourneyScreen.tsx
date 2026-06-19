import { ScrollView } from 'react-native';

import { StopPicker } from '@/components/StopPicker';
import { Screen, Title, transportStyles } from '@/components/transport-ui';
import { JourneyCard } from './components/JourneyCard';
import { JourneyTimeSelector } from './components/JourneyTimeSelector';
import { useJourneyPlanner } from './hooks/useJourneyPlanner';

export default function JourneyScreen() {
  const planner = useJourneyPlanner();

  return (
    <Screen>
      <ScrollView contentContainerStyle={transportStyles.scroll}>
        <Title>Planifier</Title>
        <StopPicker
          label="Départ"
          stops={planner.stops}
          value={planner.from}
          onSelect={planner.setFrom}
          onUseLocation={() => planner.selectNearestStop('from')}
        />
        <StopPicker
          label="Arrivée"
          stops={planner.stops}
          value={planner.to}
          onSelect={planner.setTo}
          onUseLocation={() => planner.selectNearestStop('to')}
        />

        <JourneyTimeSelector
          selectedDate={planner.selectedDate}
          onDateChange={planner.setSelectedDate}
          onQuickDate={planner.setDateFromOffset}
        />

        {planner.journeys.map((journey) => <JourneyCard key={journey.id} journey={journey} />)}
      </ScrollView>
    </Screen>
  );
}
