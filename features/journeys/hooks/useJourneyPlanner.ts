import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { api } from '@/services/api';
import type { Journey, Stop } from '@/services/api';

function addMinutes(date: Date, minutes: number) {
  return new Date(date.getTime() + minutes * 60 * 1000);
}

export function useJourneyPlanner() {
  const [stops, setStops] = useState<Stop[]>([]);
  const [from, setFrom] = useState<Stop | null>(null);
  const [to, setTo] = useState<Stop | null>(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [journeys, setJourneys] = useState<Journey[]>([]);

  useEffect(() => {
    api.stops()
      .then(({ stops }) => {
        setStops(stops);
        setFrom(stops[0] ?? null);
        setTo(stops[1] ?? null);
      })
      .catch((err) => Alert.alert('Arrets', err.message));
  }, []);

  useEffect(() => {
    if (!from || !to || from.id === to.id) return;

    api.journeys({
      fromStopId: from.id,
      toStopId: to.id,
      datetime: selectedDate.toISOString(),
      type: 'departure'
    })
      .then((result) => setJourneys(result.journeys))
      .catch((err) => Alert.alert('Itineraire', err.message));
  }, [from?.id, to?.id, selectedDate]);

  const setDateFromOffset = (minutes: number) => {
    setSelectedDate(addMinutes(new Date(), minutes));
  };

  const selectNearestStop = async (target: 'from' | 'to') => {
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

      if (target === 'from') {
        setFrom(result.stops[0]);
      } else {
        setTo(result.stops[0]);
      }
    } catch (err) {
      Alert.alert('Localisation', err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  return {
    stops,
    from,
    to,
    selectedDate,
    journeys,
    setFrom,
    setTo,
    setSelectedDate,
    setDateFromOffset,
    selectNearestStop
  };
}
