import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import * as ImagePicker from 'expo-image-picker';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type ScreenState = 'home' | 'mission' | 'camera' | 'confirmation' | 'reward' | 'complete';

type MissionTarget = {
  id: string;
  emoji: string;
  label: string;
  hint: string;
};

const missionTargets: MissionTarget[] = [
  { id: 'flower', emoji: '🌼', label: 'Find a flower', hint: 'Look for a bright bloom nearby.' },
  { id: 'tree', emoji: '🌳', label: 'Find a tree', hint: 'Spot a tall tree or branch.' },
  { id: 'bird', emoji: '🐦', label: 'Find a bird', hint: 'Watch for a feathered friend.' },
];

export default function App() {
  const [screen, setScreen] = useState<ScreenState>('home');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [foundCount, setFoundCount] = useState(0);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [capturedLabel, setCapturedLabel] = useState<string>('');

  const currentTarget = missionTargets[currentIndex];
  const progressText = `${foundCount}/${missionTargets.length} found`;

  const getRewardMessage = (count: number) =>
    count >= missionTargets.length ? 'Reward earned: 🏆 Trophy + 3 stars' : 'Reward earned: 🌟 Sticker + 10 points';

  const resetMission = () => {
    setCurrentIndex(0);
    setFoundCount(0);
    setPhotoUri(null);
  };

  const openCamera = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== 'granted') {
      Alert.alert('Camera access needed', 'Please allow the camera so Leo can confirm your find.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.8,
    });

    if (!result.canceled && result.assets?.[0]?.uri) {
      setPhotoUri(result.assets[0].uri);
      setCapturedLabel(currentTarget.label.replace('Find a ', '').replace('Find ', ''));
      setScreen('confirmation');
    }
  };

  const confirmFind = () => {
    const nextCount = foundCount + 1;
    setFoundCount(nextCount);

    if (nextCount >= missionTargets.length) {
      setScreen('complete');
      setPhotoUri(null);
      setCapturedLabel('');
      return;
    }

    setScreen('reward');
  };

  const advanceToNextTarget = () => {
    setCurrentIndex((value) => value + 1);
    setPhotoUri(null);
    setCapturedLabel('');
    setScreen('mission');
  };

  const startMission = () => {
    resetMission();
    setCapturedLabel('');
    setScreen('mission');
  };

  if (screen === 'mission') {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <Text style={styles.emoji}>{currentTarget.emoji}</Text>
        <Text style={styles.title}>Today's mission</Text>
        <Text style={styles.subtitle}>{currentTarget.label}</Text>
        <Text style={styles.helper}>{currentTarget.hint}</Text>
        <View style={styles.progressRow}>
          {missionTargets.map((target, index) => (
            <View
              key={target.id}
              style={[styles.progressDot, index < foundCount ? styles.progressDotFilled : null]}
            />
          ))}
        </View>
        <Text style={styles.progressText}>{progressText}</Text>
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={() => setScreen('camera')}>
          <Text style={styles.buttonText}>Open Camera</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.85} onPress={() => setScreen('home')}>
          <Text style={styles.secondaryButtonText}>Back Home</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'camera') {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <Text style={styles.emoji}>📷</Text>
        <Text style={styles.title}>Snap the object</Text>
        <Text style={styles.subtitle}>Leo is ready to confirm your find.</Text>
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={openCamera}>
          <Text style={styles.buttonText}>Take Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton} activeOpacity={0.85} onPress={() => setScreen('mission')}>
          <Text style={styles.secondaryButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'confirmation') {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <Text style={styles.emoji}>🦁</Text>
        <Text style={styles.title}>Leo confirms the find</Text>
        <Text style={styles.subtitle}>Nice work! Leo spotted a {capturedLabel || 'mystery item'}.</Text>
        {photoUri ? <Image source={{ uri: photoUri }} style={styles.photo} /> : null}
        <Text style={styles.rewardBadge}>🪄 Recognized: {capturedLabel || 'mystery item'}</Text>
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={confirmFind}>
          <Text style={styles.buttonText}>Claim Reward</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'reward') {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <Text style={styles.emoji}>🎉</Text>
        <Text style={styles.title}>Reward unlocked</Text>
        <Text style={styles.subtitle}>Leo cheers for your discovery.</Text>
        <Text style={styles.rewardBadge}>{getRewardMessage(foundCount)}</Text>
        <View style={styles.progressRow}>
          {missionTargets.map((target, index) => (
            <View
              key={target.id}
              style={[styles.progressDot, index < foundCount ? styles.progressDotFilled : null]}
            />
          ))}
        </View>
        <Text style={styles.progressText}>{progressText}</Text>
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={advanceToNextTarget}>
          <Text style={styles.buttonText}>Next Target</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (screen === 'complete') {
    return (
      <View style={styles.container}>
        <StatusBar style="dark" />
        <Text style={styles.emoji}>🏆</Text>
        <Text style={styles.title}>Mission complete</Text>
        <Text style={styles.subtitle}>You found every target and Leo is proud of you.</Text>
        <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={() => {
          resetMission();
          setScreen('home');
        }}>
          <Text style={styles.buttonText}>Play Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      <Text style={styles.emoji}>🦁</Text>
      <Text style={styles.title}>Safari Explorer</Text>
      <Text style={styles.subtitle}>Pick a mission, open the camera, snap a real-world object, and let Leo confirm your find.</Text>

      <TouchableOpacity style={styles.button} activeOpacity={0.85} onPress={startMission}>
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
    backgroundColor: '#FFF8E7',
    padding: 24,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2F6D6A',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#4A3428',
    textAlign: 'center',
    marginBottom: 8,
  },
  helper: {
    fontSize: 14,
    color: '#6D4A2B',
    textAlign: 'center',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#FF7A59',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 999,
    marginTop: 8,
  },
  secondaryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButtonText: {
    color: '#2F6D6A',
    fontSize: 14,
    fontWeight: '600',
  },
  progressRow: {
    flexDirection: 'row',
    marginVertical: 12,
    gap: 8,
  },
  progressDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    backgroundColor: '#D8C8A8',
  },
  progressDotFilled: {
    backgroundColor: '#2F6D6A',
  },
  progressText: {
    color: '#4A3428',
    marginBottom: 12,
  },
  rewardBadge: {
    color: '#2F6D6A',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
  photo: {
    width: 220,
    height: 220,
    borderRadius: 16,
    marginBottom: 16,
    backgroundColor: '#E9D8B8',
  },
});
