import { StyleSheet } from 'react-native-unistyles';
import { View } from 'react-native';

import { Container, ScreenContent } from '@/components';

export default function Home() {
  return (
    <View style={styles.container}>
      <Container>
        <ScreenContent path="app/index.tsx" title="Home"></ScreenContent>
        {/* EXAMPLE: Link to another screen */}
        {/* 
        <Link href={{ pathname: '/details', params: { name: 'Dan' } }} asChild>
          <Button title="Show Details" style={styles.button} />
        </Link> 
        */}
      </Container>
    </View>
  );
}

const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  button: {
    marginHorizontal: theme.margins.xl,
  },
}));
