import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import FormInput from '../components/FormInput';
import { mealCategoryData } from '../data/MealCategoryData';

export default function AddMealPlan() {
  const [mealName, setMealName] = useState('');
  const [category, setCategory] = useState('');

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(60)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 700,
        useNativeDriver: true
      })
    ]).start();
  }, []);

  const handleSave = () => {
    alert(`Meal Added:\n${mealName} (${category})`);
  };

  return (
    <ScrollView style={styles.container}>

      <Animated.View style={[
        styles.header,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
      ]}>
        <View style={styles.topRow}>
          <Text style={styles.title}>Add Meal Plan</Text>

          <TouchableOpacity>
            <Ionicons name="person-circle-outline" size={30} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>
          Add your new meal 🍽️
        </Text>
      </Animated.View>

      <Animated.View style={[
        styles.formContainer,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
      ]}>

        <FormInput
          label="Meal Name"
          value={mealName}
          onChangeText={setMealName}
          placeholder="Enter meal name..."
        />

        <Text style={styles.label}>Category</Text>

        <View style={styles.categoryContainer}>
          {mealCategoryData.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.categoryButton,
                category === item.name && styles.categoryActive
              ]}
              onPress={() => setCategory(item.name)}
            >
              <Text
                style={[
                  styles.categoryText,
                  category === item.name && styles.categoryTextActive
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Meal</Text>
        </TouchableOpacity>

      </Animated.View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },

  header: {
    padding: 20,
    backgroundColor: '#4CAF50',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff'
  },

  subtitle: {
    fontSize: 14,
    color: '#e0f2f1',
    marginTop: 5
  },

  formContainer: {
    padding: 15
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333'
  },

  categoryContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },

  categoryButton: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    width: '30%',
    alignItems: 'center'
  },

  categoryActive: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50'
  },

  categoryText: {
    color: '#333'
  },

  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold'
  },

  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});