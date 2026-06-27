import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/tokens';

export function HomeScreen({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🦁</Text>
      <Text style={styles.title}>Safari Explorer</Text>
      <Text style={styles.subtitle}>Go on a photo mission and help Leo find nature treasures.</Text>

      <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => navigation.navigate('Mission')}>
        <Text style={styles.buttonText}>Start Mission</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.cream,
    padding: 24,
  },
  emoji: {
    fontSize: 56,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: colors.teal,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.cocoa,
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    backgroundColor: colors.coral,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
