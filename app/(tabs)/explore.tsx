import { StyleSheet } from 'react-native-unistyles';
import { View } from 'react-native';

import { Container, ScreenContent } from '@/components';

export default function Explore() {
  return (
    <View style={styles.container}>
      <Container>
        <ScreenContent path="app/(tabs)/explore.tsx" title="Explore"></ScreenContent>
      </Container>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
}));
