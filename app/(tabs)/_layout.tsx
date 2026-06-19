import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router';

import { Colors } from '@/constants/theme';
import { useAuth } from '@/contexts/auth';
import { useColorScheme } from '@/hooks/use-color-scheme';

const protectedTabs = ['index', 'stops', 'vehicles'];

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const { user, booting } = useAuth();

  if (booting) {
    return null;
  }

  return (
    <Tabs
      screenListeners={({ route }) => ({
        tabPress: (event) => {
          if (!user && protectedTabs.includes(route.name)) {
            event.preventDefault();
          }
        }
      })}
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme].tint,
        tabBarInactiveTintColor: Colors[colorScheme].tabIconDefault,
        tabBarStyle: {
          backgroundColor: Colors[colorScheme].surface,
          borderTopColor: Colors[colorScheme].border
        },
        headerStyle: {
          backgroundColor: Colors[colorScheme].surface
        },
        headerTintColor: Colors[colorScheme].text,
        headerTitleStyle: {
          fontWeight: '800'
        }
      }}>
      <Tabs.Screen
        name="index"
        redirect={!user}
        options={{
          title: 'Trajets',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="map-marker-path" size={28} color={color} />
        }}
      />
      <Tabs.Screen
        name="stops"
        redirect={!user}
        options={{
          title: 'Arrets',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="clock-outline" size={28} color={color} />
        }}
      />
      <Tabs.Screen
        name="vehicles"
        redirect={!user}
        options={{
          title: 'Vehicules',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="bus" size={28} color={color} />
        }}
      />
      <Tabs.Screen
        name="auth"
        options={{
          title: user ? 'Compte' : 'Connexion',
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="account-circle" size={28} color={color} />
        }}
      />
    </Tabs>
  );
}
