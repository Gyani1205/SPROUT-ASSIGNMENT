import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/tokens';

export function MissionScreen({ navigation }: { navigation: any }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Today's Mission</Text>
      <Text style={styles.mission}>Find 2 flowers</Text>
      <Text style={styles.desc}>Snap a photo of flowers and Leo will cheer for you.</Text>
      <TouchableOpacity style={styles.button} activeOpacity={0.8} onPress={() => navigation.navigate('Camera')}>
        <Text style={styles.buttonText}>Open Camera</Text>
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
  mission: { fontSize: 32, fontWeight: '700', color: colors.coral, marginBottom: 8 },
  desc: { fontSize: 16, color: colors.cocoa, textAlign: 'center', marginBottom: 24 },
  button: { backgroundColor: colors.coral, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 999, marginBottom: 12 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  secondary: { paddingVertical: 8 },
  secondaryText: { color: colors.teal, fontSize: 15, fontWeight: '600' },
});
