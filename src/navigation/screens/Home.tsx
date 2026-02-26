import { Button, } from '@react-navigation/elements';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { MatchingAnimation } from '../../components/MatchingAnimation';

export function Home() {
  const [animationVisible, setAnimationVisible] = useState(false)

  return (
    <View style={styles.container}>

      <Button onPress={() => setAnimationVisible(true)}>
        Start Matching
      </Button>

      {animationVisible && <MatchingAnimation />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
});
