import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import MealItem from '../components/MealItem';
import { mealData } from '../data/MealData';

export default function HomeScreen() {
  const [search, setSearch] = useState('');
  const [meals, setMeals] = useState(mealData);

  const handleAddMeal = () => {
    alert('Fitur Add Meal Plan belum tersedia 😄');
  };

  return (
    <ScrollView style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        
        {/* BARIS ATAS */}
        <View style={styles.topRow}>
          <Text style={styles.title}>MealScheduler</Text>

          {/* ICON PROFILE */}
          <TouchableOpacity>
            <Ionicons name="person-circle-outline" size={30} color="#fff" />
          </TouchableOpacity>
        </View>

        <Text style={styles.subtitle}>Plan your meals easily 🍽️</Text>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search meals..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* BUTTON ADD MEAL */}
      <TouchableOpacity style={styles.addButton} onPress={handleAddMeal}>
        <Text style={styles.addButtonText}>+ Add Meal Plan</Text>
      </TouchableOpacity>

      {/* FEATURED */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Recommendation</Text>
        <Image
          source={{
            uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe00IwhRSBhVnwHbhQKKk3KFmg2aHmf5-lCQ&s'
          }}
          style={styles.image}
        />
        <Text style={styles.mealTitle}>Grilled Chicken Salad</Text>
        <Text style={styles.mealDesc}>
          Healthy and fresh meal for your day.
        </Text>
      </View>

      {/* LIST */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Meal Plan</Text>

        {meals.map((item) => (
          <MealItem key={item.id} title={item.title} />
        ))}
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
  }
});