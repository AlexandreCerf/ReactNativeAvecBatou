import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const memoryStore = new Map<string, string>();

export async function saveToken(token: string) {
  if (Platform.OS === 'web') {
    memoryStore.set('token', token);
    return;
  }
  await SecureStore.setItemAsync('token', token);
}

export async function getToken() {
  if (Platform.OS === 'web') {
    return memoryStore.get('token') ?? null;
  }
  return SecureStore.getItemAsync('token');
}

export async function deleteToken() {
  if (Platform.OS === 'web') {
    memoryStore.delete('token');
    return;
  }
  await SecureStore.deleteItemAsync('token');
}
