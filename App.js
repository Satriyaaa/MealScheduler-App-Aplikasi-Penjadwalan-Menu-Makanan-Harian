import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TextInput,
  StyleSheet
} from 'react-native';

/* =========================
   Komponen Child (Props)
========================= */
function MealItem({ title }) {
  return (
    <View style={styles.mealCard}>
      <Text style={styles.mealText}>{title}</Text>
    </View>
  );
}

/* =========================
   Komponen Utama
========================= */
export default function HomeScreen() {
  const [search, setSearch] = useState('');

  // STATE meal list
  const [meals, setMeals] = useState([
    { id: 1, title: '🍳 Breakfast - Omelette' },
    { id: 2, title: '🍛 Lunch - Nasi Goreng' },
    { id: 3, title: '🍝 Dinner - Spaghetti' }
  ]);

  return (
    <ScrollView style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>MealScheduler</Text>
        <Text style={styles.subtitle}>Plan your meals easily 🍽️</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Search meals..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Featured Meal */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Recommendation</Text>
        <Image
          source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe00IwhRSBhVnwHbhQKKk3KFmg2aHmf5-lCQ&s' }}
          style={styles.image}
        />
        <Text style={styles.mealTitle}>Grilled Chicken Salad</Text>
        <Text style={styles.mealDesc}>
          Healthy and fresh meal for your day.
        </Text>
      </View>

      {/* Meal List */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Your Meal Plan</Text>

        {/* Kirim data ke komponen MealItem (props) */}
        {meals.map((item) => (
          <MealItem key={item.id} title={item.title} />
        ))}

      </View>

    </ScrollView>
  );
}

/* =========================
   Styles
========================= */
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
  mealCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2
  },
  mealText: {
    fontSize: 14
  }
});