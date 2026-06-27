import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/tokens';

export function RewardScreen({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🎉</Text>
      <Text style={styles.title}>Great find!</Text>
      <Text style={styles.subtitle}>Leo says you found a flower. Nice work!</Text>
      <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => navigation.navigate('Trophy')}>
        <Text style={styles.buttonText}>See Trophy</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondary} activeOpacity={0.8} onPress={() => navigation.navigate('Home')}>
        <Text style={styles.secondaryText}>Back Home</Text>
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
  emoji: { fontSize: 56, marginBottom: 12 },
  title: { fontSize: 24, fontWeight: '700', color: colors.teal, marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.cocoa, textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: colors.coral, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, marginBottom: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondary: { paddingVertical: 8 },
  secondaryText: { color: colors.teal, fontSize: 15, fontWeight: '600' },
});
