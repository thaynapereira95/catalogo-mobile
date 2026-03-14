import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import ProductsScreen from '../screens/ProductsScreen';
import { colors } from '../styles/colors';

const Tab = createMaterialTopTabNavigator();

function MasculinoScreen(props) {
  return (
    <ProductsScreen
      {...props}
      route={{
        ...props.route,
        name: 'Masculino',
        params: {
          categories: ['mens-shirts', 'mens-shoes', 'mens-watches'],
        },
      }}
    />
  );
}

function FemininoScreen(props) {
  return (
    <ProductsScreen
      {...props}
      route={{
        ...props.route,
        name: 'Feminino',
        params: {
          categories: [
            'womens-bags',
            'womens-dresses',
            'womens-jewellery',
            'womens-shoes',
            'womens-watches',
          ],
        },
      }}
    />
  );
}

export default function TabsNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarIndicatorStyle: { backgroundColor: colors.primary },
        tabBarLabelStyle: { fontWeight: '700', fontSize: 13 },
        tabBarStyle: { backgroundColor: colors.white },
      }}
    >
      <Tab.Screen name="Masculino" component={MasculinoScreen} />
      <Tab.Screen name="Feminino" component={FemininoScreen} />
    </Tab.Navigator>
  );
}