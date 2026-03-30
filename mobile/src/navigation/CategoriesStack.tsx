import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {CategoriesListScreen} from '../screens/categories/CategoriesListScreen';
import {CategoryItemsScreen} from '../screens/categories/CategoryItemsScreen';
import {FurnitureDetailScreen} from '../screens/furniture/FurnitureDetailScreen';

const Stack = createNativeStackNavigator();

export const CategoriesStack: React.FC = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="CategoriesList" component={CategoriesListScreen} />
      <Stack.Screen name="CategoryItems" component={CategoryItemsScreen} />
      <Stack.Screen name="FurnitureDetail" component={FurnitureDetailScreen} />
    </Stack.Navigator>
  );
};
