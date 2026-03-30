import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ServicesListScreen} from '../screens/services/ServicesListScreen';
import {ServiceDetailScreen} from '../screens/services/ServiceDetailScreen';

const Stack = createNativeStackNavigator();

export const ServicesStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="ServicesList" component={ServicesListScreen} />
      <Stack.Screen name="ServiceDetail" component={ServiceDetailScreen} />
    </Stack.Navigator>
  );
};
