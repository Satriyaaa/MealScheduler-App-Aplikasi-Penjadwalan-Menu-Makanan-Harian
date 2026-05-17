import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import FormInput from '../components/FormInput';
import { mealCategoryData } from '../data/MealCategoryData';

export default function EditMealScreen({ route, navigation }) {

  // AMBIL DATA DARI SCREEN SEBELUMNYA
  const { meal } = route.params;

  // STATE
  const [mealName, setMealName] = useState(meal.mealName);
  const [category, setCategory] = useState(meal.category);

  // ANIMATION
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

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

  // UPDATE API (PUT)
  const handleUpdate = async () => {

    // VALIDASI
    if (mealName === '' || category === '') {

      Alert.alert(
        'Error',
        'Please fill all fields'
      );

      return;
    }

    try {

      await fetch(
        `https://6a01937e36fb6ad04de13121.mockapi.io/meals/${meal.id}`,
        {
          method: 'PUT',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            mealName: mealName,
            category: category,
          }),
        }
      );

      Alert.alert(
        'Success',
        'Meal updated successfully 🍽️'
      );

      navigation.goBack();

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Error',
        'Failed to update meal'
      );
    }
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <Animated.View
        style={[
          styles.header,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >

        <View style={styles.topRow}>

          <Text style={styles.title}>
            Edit Meal
          </Text>

          <TouchableOpacity>
            <Ionicons
              name="create-outline"
              size={30}
              color="#fff"
            />
          </TouchableOpacity>

        </View>

        <Text style={styles.subtitle}>
          Update your meal 🍽️
        </Text>

      </Animated.View>

      {/* FORM */}
      <Animated.View
        style={[
          styles.formContainer,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >

        {/* MEAL NAME */}
        <FormInput
          label="Meal Name"
          value={mealName}
          onChangeText={setMealName}
          placeholder="Enter meal name..."
        />

        {/* CATEGORY */}
        <Text style={styles.label}>
          Category
        </Text>

        <View style={styles.categoryContainer}>

          {mealCategoryData.map((item) => (

            <TouchableOpacity
              key={item.id}
              style={[
                styles.categoryButton,

                category === item.name &&
                styles.categoryActive
              ]}
              onPress={() => setCategory(item.name)}
            >

              <Text
                style={[
                  styles.categoryText,

                  category === item.name &&
                  styles.categoryTextActive
                ]}
              >
                {item.name}
              </Text>

            </TouchableOpacity>

          ))}

        </View>

        {/* UPDATE BUTTON */}
        <TouchableOpacity
          style={styles.updateButton}
          onPress={handleUpdate}
        >

          <Text style={styles.updateButtonText}>
            Update Meal
          </Text>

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

  updateButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },

  updateButtonText: {
    color: '#fff',
    fontWeight: 'bold'
  }

});