import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { api } from '@/services/api';
import type { Departure, Incident, Stop } from '@/services/api';

export function useStops() {
  const [stops, setStops] = useState<Stop[]>([]);
  const [selected, setSelected] = useState<Stop | null>(null);
  const [departures, setDepartures] = useState<Departure[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [, tick] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => tick((value) => value + 1), 30000);
    return () => clearInterval(timer);
  }, []);

  const loadStops = async () => {
    try {
      setStops((await api.stops()).stops);
    } catch (err) {
      Alert.alert('Arrets', err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  const openStop = async (stop: Stop) => {
    setSelected(stop);
    try {
      const [departuresResult, incidentsResult] = await Promise.all([
        api.departures(stop.id),
        api.incidents({ stopId: stop.id })
      ]);
      setDepartures(departuresResult.departures);
      setIncidents(incidentsResult.incidents);
    } catch (err) {
      Alert.alert('Arret', err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  const openNearestStop = async () => {
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (permission.status !== 'granted') {
        Alert.alert('Localisation', 'Permission refusee.');
        return;
      }

      const position = await Location.getCurrentPositionAsync({});
      const result = await api.nearestStops({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
        limit: 1
      });

      if (result.stops[0]) {
        await openStop(result.stops[0]);
      }
    } catch (err) {
      Alert.alert('Localisation', err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  useEffect(() => {
    loadStops();
  }, []);

  return {
    stops,
    selected,
    departures,
    incidents,
    setSelected,
    loadStops,
    openStop,
    openNearestStop
  };
}
