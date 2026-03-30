import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {ContactUsScreen} from '../screens/contact/ContactUsScreen';

const Stack = createNativeStackNavigator();

export const ContactStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="ContactUs" component={ContactUsScreen} />
    </Stack.Navigator>
  );
};
