import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {HomeScreen} from '../screens/home/HomeScreen';
import {FurnitureDetailScreen} from '../screens/furniture/FurnitureDetailScreen';

const Stack = createNativeStackNavigator();

export const HomeStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="FurnitureDetail" component={FurnitureDetailScreen} />
    </Stack.Navigator>
  );
};
