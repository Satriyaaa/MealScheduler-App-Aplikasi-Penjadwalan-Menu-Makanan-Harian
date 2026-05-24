import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';

import { supabase } from '../config/supabase';

export default function LoginScreen({ navigation }) {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {

    if (email === '' || password === '') {

      Alert.alert(
        'Error',
        'Please fill all fields'
      );

      return;
    }

    // LOGIN SUPABASE
    const { data, error } =
      await supabase.auth.signInWithPassword({

        email: email,
        password: password

      });

    if (error) {

      Alert.alert(
        'Login Failed',
        error.message
      );

    } else {

      Alert.alert(
        'Success',
        'Login Success'
      );

      navigation.replace('MainTabs');
    }
  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>

        <Text style={styles.title}>
          MealScheduler
        </Text>

        <Text style={styles.subtitle}>
          Login to your account 🍽️
        </Text>

      </View>

      <View style={styles.formContainer}>

        <Text style={styles.label}>
          Email
        </Text>

        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />

        <Text style={styles.label}>
          Password
        </Text>

        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleLogin}
        >

          <Text style={styles.buttonText}>
            Login
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Register')}
        >

          <Text style={styles.registerText}>
            Don't have an account? Register
          </Text>

        </TouchableOpacity>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },

  header: {
    backgroundColor: '#4CAF50',
    padding: 30,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff'
  },

  subtitle: {
    fontSize: 15,
    color: '#e0f2f1',
    marginTop: 5
  },

  formContainer: {
    padding: 20
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333'
  },

  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd'
  },

  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  registerText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#4CAF50',
    fontWeight: 'bold'
  }

});