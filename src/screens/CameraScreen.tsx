import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/tokens';

export function CameraScreen({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Camera Mission</Text>
      <Text style={styles.subtitle}>Point your camera at a flower and tap capture.</Text>
      <View style={styles.preview} />
      <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => navigation.navigate('Reward')}>
        <Text style={styles.buttonText}>Capture</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.secondary} activeOpacity={0.8} onPress={() => navigation.goBack()}>
        <Text style={styles.secondaryText}>Back</Text>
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
  title: { fontSize: 24, fontWeight: '700', color: colors.teal, marginBottom: 8 },
  subtitle: { fontSize: 16, color: colors.cocoa, textAlign: 'center', marginBottom: 20 },
  preview: {
    width: 240,
    height: 320,
    backgroundColor: '#ddd',
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: colors.coral,
  },
  button: { backgroundColor: colors.coral, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, marginBottom: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondary: { paddingVertical: 8 },
  secondaryText: { color: colors.teal, fontSize: 15, fontWeight: '600' },
});
