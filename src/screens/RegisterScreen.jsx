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

export default function RegisterScreen({ navigation }) {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = async () => {

    if (
      name === '' ||
      email === '' ||
      password === '' ||
      confirmPassword === ''
    ) {
      Alert.alert(
        'Error',
        'Please fill all fields'
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        'Error',
        'Password does not match'
      );
      return;
    }

    // REGISTER SUPABASE
    const { data, error } = await supabase.auth.signUp({

      email: email,
      password: password,

      options: {
        data: {
          full_name: name
        }
      }

    });

    if (error) {

      Alert.alert(
        'Register Failed',
        error.message
      );

    } else {

      Alert.alert(
        'Success',
        'Register Success'
      );

      navigation.navigate('Login');
    }
  };

  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.title}>Register</Text>

        <Text style={styles.subtitle}>
          Create your MealScheduler account 🍽️
        </Text>
      </View>

      <View style={styles.formContainer}>

        <Text style={styles.label}>Full Name</Text>

        <TextInput
          placeholder="Enter your full name"
          value={name}
          onChangeText={setName}
          style={styles.input}
        />

        <Text style={styles.label}>Email</Text>

        <TextInput
          placeholder="Enter your email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />

        <Text style={styles.label}>Password</Text>

        <TextInput
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry={true}
          style={styles.input}
        />

        <Text style={styles.label}>
          Confirm Password
        </Text>

        <TextInput
          placeholder="Confirm your password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={true}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleRegister}
        >

          <Text style={styles.buttonText}>
            Register
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
        >

          <Text style={styles.loginText}>
            Already have an account? Login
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

  loginText: {
    textAlign: 'center',
    marginTop: 20,
    color: '#4CAF50',
    fontWeight: 'bold'
  }

});