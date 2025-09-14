import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { MainStack } from './MainStack';

export const RootNavigation = () => {
  return (
    <NavigationContainer>
      <MainStack />
    </NavigationContainer>
  );
};