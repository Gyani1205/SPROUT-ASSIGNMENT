import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeScreen } from '../screens/HomeScreen';
import { MissionScreen } from '../screens/MissionScreen';
import { CameraScreen } from '../screens/CameraScreen';
import { RewardScreen } from '../screens/RewardScreen';
import { TrophyScreen } from '../screens/TrophyScreen';

const Stack = createNativeStackNavigator();

export function RootNavigator() {
  return (
    <NavigationContainer independent={true}>
      <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Mission" component={MissionScreen} />
        <Stack.Screen name="Camera" component={CameraScreen} />
        <Stack.Screen name="Reward" component={RewardScreen} />
        <Stack.Screen name="Trophy" component={TrophyScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
