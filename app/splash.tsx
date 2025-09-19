import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  StyleSheet,
  View
} from 'react-native';

export default function Splash() {
  const router = useRouter();
  const bounceAnim = useRef(new Animated.Value(0)).current; // posisi awal

  useEffect(() => {
    // Efek bounce looping
    Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -20, // naik
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0, // turun
          duration: 600,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Setelah 2 detik pindah ke login
    const timeout = setTimeout(() => {
      router.replace('/login');
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[
          styles.text,
          {
            transform: [{ translateY: bounceAnim }],
          },
        ]}
      >
        App Recognition
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#8b72f7', // sama seperti warna tombol login
  },
});
