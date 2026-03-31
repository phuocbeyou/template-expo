import { useEffect } from 'react';
import { useUnistyles } from 'react-native-unistyles';
import { Stack } from 'expo-router';
import { QueryClientProvider } from '@tanstack/react-query';
import * as SplashScreen from 'expo-splash-screen';
import { View, Text } from 'react-native';
import { HotUpdater } from '@hot-updater/react-native';

import { queryClient } from '../src/lib/react-query';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

function Layout() {
  const { theme } = useUnistyles();

  useEffect(() => {
    // Hide the splash screen once the layout is mounted.
    // In a real app, you might want to wait for fonts or other resources.
    const hideSplash = async () => {
      await SplashScreen.hideAsync();
    };
    hideSplash();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: theme.colors.background,
          },
          headerTitleStyle: {
            color: theme.colors.typography,
          },
          headerTintColor: theme.colors.typography,
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </QueryClientProvider>
  );
}

export default HotUpdater.wrap({
  baseURL: 'https://<your-worker-name>.<your-subdomain>.workers.dev/api/check-update',
  updateStrategy: 'appVersion', // or "fingerprint"
  updateMode: 'auto',
  fallbackComponent: ({ progress, status }: { progress: number, status: string }) => (
    <View
      style={{
        flex: 1,
        padding: 20,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
      }}>
      <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
        {status === 'UPDATING' ? 'Updating...' : 'Checking for Update...'}
      </Text>
      {progress > 0 ? (
        <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>
          {Math.round(progress * 100)}%
        </Text>
      ) : null}
    </View>
  ),
})(Layout);
