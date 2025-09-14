import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { TaskProvider } from './src/context/TaskContext';
import { RootNavigation } from './src/navigation';
import { enableScreens } from 'react-native-screens';

enableScreens();

export default function App() {
  return (
    <TaskProvider>
      <StatusBar style="dark" />
      <RootNavigation />
    </TaskProvider>
  );
}