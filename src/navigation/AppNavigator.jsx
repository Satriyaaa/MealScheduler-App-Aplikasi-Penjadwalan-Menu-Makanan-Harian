import React from 'react';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AddMealPlan from '../screens/AddMealPlan';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import EditMealScreen from '../screens/EditMealScreen';
import BottomTabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false
      }}
    >

      {/* LOGIN */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      {/* REGISTER */}
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />

       {/* ADD MEAL */}
       <Stack.Screen
        name="AddMealPlan"
        component={AddMealPlan}
      />

      {/* MAIN TAB */}
      <Stack.Screen
        name="MainTabs"
        component={BottomTabNavigator}
      />

       {/* PROFILE */}
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
      />

      {/* EDIT PROFILE */}
      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
      />
      <Stack.Screen
         name="EditMeal"
         component={EditMealScreen}
      />

    </Stack.Navigator>
  );
}