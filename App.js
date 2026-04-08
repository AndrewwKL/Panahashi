import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

import { CartProvider } from './context/CartContext';

// SCREENS
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import CartScreen from './screens/CartScreen';
import OrderConfirmationScreen from './screens/OrderConfirmationScreen';
import ProfileScreen from './screens/ProfileScreen';
import OrdersScreen from './screens/OrdersScreen'; // 🔥 NUEVO

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// 🔻 TABS (MENU INFERIOR)
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 65,
          paddingBottom: 10,
          paddingTop: 10,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, color: focused ? '#F97316' : '#aaa' }}>
              🏠
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, color: focused ? '#F97316' : '#aaa' }}>
              🛒
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Orders"
        component={OrdersScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, color: focused ? '#F97316' : '#aaa' }}>
              📦
            </Text>
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Text style={{ fontSize: 22, color: focused ? '#F97316' : '#aaa' }}>
              👤
            </Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// 🔻 APP PRINCIPAL
export default function App() {
  return (
    <CartProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          
          {/* LOGIN */}
          <Stack.Screen name="Login" component={LoginScreen} />

          {/* APP CON TABS */}
          <Stack.Screen name="Main" component={MainTabs} />

          {/* DETALLE PRODUCTO */}
          <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />

          {/* CONFIRMACIÓN DE ORDEN (QR GRANDE) */}
          <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />

        </Stack.Navigator>
      </NavigationContainer>
    </CartProvider>
  );
}