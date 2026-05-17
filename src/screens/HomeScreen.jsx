import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
 Image,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert
} from 'react-native';

import {
  useFocusEffect
} from '@react-navigation/native';

import { Ionicons } from '@expo/vector-icons';

import MealItem from '../components/MealItem';

export default function HomeScreen({ navigation }) {

  // STATE
  const [search, setSearch] = useState('');
  const [meals, setMeals] = useState([]);

  // ANIMATION
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  // LOAD ANIMATION
  useEffect(() => {

    Animated.parallel([

      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true
      }),

      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true
      })

    ]).start();

  }, []);

  // GET API
  useFocusEffect(
    React.useCallback(() => {
  
      getMeals();
  
    }, [])
  );

  // GET DATA
  const getMeals = async () => {

    try {

      const response = await fetch(
        'https://6a01937e36fb6ad04de13121.mockapi.io/meals'
      );

      const data = await response.json();

      setMeals(data);

    } catch (error) {

      console.log(error);

      Alert.alert(
        'Error',
        'Failed to load meals'
      );
    }
  };

  // DELETE API + ALERT
  const deleteMeal = async (id) => {

    Alert.alert(
      'Hapus Meal',
      'Yakin ingin menghapus meal ini?',
      [

        {
          text: 'BATAL',
          style: 'cancel'
        },

        {
          text: 'HAPUS',

          onPress: async () => {

            try {

              await fetch(
                `https://6a01937e36fb6ad04de13121.mockapi.io/meals/${id}`,
                {
                  method: 'DELETE'
                }
              );

              // UPDATE STATE
              setMeals(
                meals.filter((item) => item.id !== id)
              );

              Alert.alert(
                'Berhasil',
                'Meal berhasil dihapus'
              );

            } catch (error) {

              console.log(error);

              Alert.alert(
                'Error',
                'Failed to delete meal'
              );
            }
          }
        }

      ]
    );
  };

  // SEARCH FILTER
  const filteredMeals = meals.filter((item) =>
    item.mealName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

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
            MealScheduler
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Profile')}
          >

            <Ionicons
              name="person-circle-outline"
              size={30}
              color="#fff"
            />

          </TouchableOpacity>

        </View>

        <Text style={styles.subtitle}>
          Plan your meals easily 🍽️
        </Text>

      </Animated.View>

      {/* SEARCH */}
      <Animated.View style={{ opacity: fadeAnim }}>

        <View style={styles.searchContainer}>

          <TextInput
            placeholder="Search meals..."
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
          />

        </View>

      </Animated.View>

      {/* ADD BUTTON */}
      <Animated.View style={{ opacity: fadeAnim }}>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddMealPlan')}
        >

          <Text style={styles.addButtonText}>
            + Add Meal Plan
          </Text>

        </TouchableOpacity>

      </Animated.View>

      {/* FEATURED */}
      <Animated.View
        style={[
          styles.section,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >

        <Text style={styles.sectionTitle}>
          Today's Recommendation
        </Text>

        <Image
          source={{
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe00IwhRSBhVnwHbhQKKk3KFmg2aHmf5-lCQ&s'
          }}
          style={styles.image}
        />

        <Text style={styles.mealTitle}>
          Grilled Chicken Salad
        </Text>

        <Text style={styles.mealDesc}>
          Healthy and fresh meal for your day.
        </Text>

      </Animated.View>

      {/* MEAL LIST */}
      <Animated.View style={{ opacity: fadeAnim }}>

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Your Meal Plan
          </Text>

          {filteredMeals.map((item) => (

            <View
              key={item.id}
              style={styles.mealContainer}
            >

              {/* MEAL ITEM */}
              <MealItem
                title={`${item.mealName} (${item.category})`}
              />

              {/* BUTTON CONTAINER */}
              <View style={styles.buttonRow}>

                {/* EDIT BUTTON */}
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() =>
                    navigation.navigate('EditMeal', {
                      meal: item
                    })
                  }
                >

                  <Ionicons
                    name="create"
                    size={20}
                    color="#fff"
                  />

                </TouchableOpacity>

                {/* DELETE BUTTON */}
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => deleteMeal(item.id)}
                >

                  <Ionicons
                    name="trash"
                    size={20}
                    color="#fff"
                  />

                </TouchableOpacity>

              </View>

            </View>

          ))}

        </View>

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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff'
  },

  subtitle: {
    fontSize: 14,
    color: '#e0f2f1',
    marginTop: 5
  },

  searchContainer: {
    padding: 15
  },

  searchInput: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd'
  },

  addButton: {
    backgroundColor: '#4CAF50',
    marginHorizontal: 15,
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 10,
  },

  addButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  section: {
    padding: 15
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },

  image: {
    width: '100%',
    height: 180,
    borderRadius: 15,
    marginBottom: 10
  },

  mealTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },

  mealDesc: {
    fontSize: 13,
    color: '#666'
  },

  mealContainer: {
    marginBottom: 15
  },

  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5
  },

  editButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    width: '48%'
  },

  deleteButton: {
    backgroundColor: '#f44336',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
    width: '48%'
  }

});