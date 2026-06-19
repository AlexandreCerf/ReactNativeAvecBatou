import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import { api } from '@/services/api';
import type { Line, Vehicle } from '@/services/api';

export function useVehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [lines, setLines] = useState<Line[]>([]);
  const [type, setType] = useState('');
  const [lineId, setLineId] = useState<number | ''>('');
  const [updatedAt, setUpdatedAt] = useState('');

  const load = async () => {
    try {
      const [vehicleResult, lineResult] = await Promise.all([
        api.vehicles({ type, lineId }),
        api.lines()
      ]);
      setVehicles(vehicleResult.vehicles);
      setLines(lineResult.lines);
      setUpdatedAt(vehicleResult.updatedAt);
    } catch (err) {
      Alert.alert('Vehicules', err instanceof Error ? err.message : 'Erreur inconnue');
    }
  };

  useEffect(() => {
    load();
  }, [type, lineId]);

  return {
    vehicles,
    lines,
    type,
    lineId,
    updatedAt,
    setType,
    setLineId,
    load
  };
}
