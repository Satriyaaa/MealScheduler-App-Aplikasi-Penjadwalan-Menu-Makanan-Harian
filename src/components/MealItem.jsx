import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const MealItem = ({ title }) => {
  return (
    <View style={styles.mealCard}>
      <Text style={styles.mealText}>{title}</Text>
    </View>
  );
};

export default MealItem;

const styles = StyleSheet.create({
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