import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import {HomeStack} from './HomeStack';
import {CategoriesStack} from './CategoriesStack';
import {ServicesStack} from './ServicesStack';
import {ContactStack} from './ContactStack';
import {ProfileStack} from './ProfileStack';
import {colors} from '../theme';

const Tab = createBottomTabNavigator();

export const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.primaryDark,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '600',
        },
        tabBarIcon: ({focused, color}) => {
          let iconName: string;
          const iconSize = 22;

          switch (route.name) {
            case 'HomeTab':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'CategoriesTab':
              iconName = focused ? 'grid' : 'grid-outline';
              break;
            case 'ServicesTab':
              iconName = focused ? 'construct' : 'construct-outline';
              break;
            case 'ContactTab':
              iconName = focused ? 'mail' : 'mail-outline';
              break;
            case 'ProfileTab':
              iconName = focused ? 'person' : 'person-outline';
              break;
            default:
              iconName = 'ellipse-outline';
          }

          return <Icon name={iconName} size={iconSize} color={color} />;
        },
      })}>
      <Tab.Screen
        name="HomeTab"
        component={HomeStack}
        options={{tabBarLabel: 'Home'}}
      />
      <Tab.Screen
        name="CategoriesTab"
        component={CategoriesStack}
        options={{tabBarLabel: 'Categories'}}
      />
      <Tab.Screen
        name="ServicesTab"
        component={ServicesStack}
        options={{tabBarLabel: 'Services'}}
      />
      <Tab.Screen
        name="ContactTab"
        component={ContactStack}
        options={{tabBarLabel: 'Contact'}}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStack}
        options={{tabBarLabel: 'Profile'}}
      />
    </Tab.Navigator>
  );
};
