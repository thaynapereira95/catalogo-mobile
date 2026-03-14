import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import TabsNavigator from './TabsNavigator';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import { useAuth } from '../context/AuthContext';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user } = useAuth();

  return (
    <Stack.Navigator>
      {!user ? (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <>
          <Stack.Screen
            name="Produtos"
            component={TabsNavigator}
            options={{ title: 'Catálogo de Produtos' }}
          />
          <Stack.Screen
            name="Detalhes"
            component={ProductDetailsScreen}
            options={{ title: 'Detalhes do Produto' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}