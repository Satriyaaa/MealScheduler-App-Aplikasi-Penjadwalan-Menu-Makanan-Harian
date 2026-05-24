import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Image,
  TouchableOpacity,
  Alert
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import ProfileItem from '../components/ProfileItem';
import { profileMenuData } from '../data/profileMenuData';
import { useFocusEffect } from '@react-navigation/native';
import { supabase } from '../config/supabase';

export default function ProfileScreen({ navigation }) {

  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');

  // GET USER
  useFocusEffect(
    React.useCallback(() => {
  
      getUser();
  
    }, [])
  );

  const getUser = async () => {

    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (user) {

      setUserName(
        user.user_metadata.full_name
      );

      setUserEmail(
        user.email
      );
    }
  };

  // LOGOUT
  const handleLogout = async () => {

    Alert.alert(
      'Logout',
      'Are you sure want to logout?',
      [

        {
          text: 'Cancel',
          style: 'cancel'
        },

        {
          text: 'Logout',

          onPress: async () => {

            await supabase.auth.signOut();

            navigation.replace('Login');
          }
        }

      ]
    );
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <View style={styles.topRow}>

          <Text style={styles.title}>
            Profile
          </Text>

          <Ionicons
            name="person-circle-outline"
            size={30}
            color="#fff"
          />

        </View>

        {/* USER INFO */}
        <View style={styles.profileInfo}>

          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
            }}
            style={styles.avatar}
          />

          <Text style={styles.name}>
            {userName}
          </Text>

          <Text style={styles.email}>
            {userEmail}
          </Text>

        </View>

      </View>

      {/* MENU */}
      <View style={styles.menuContainer}>

        {profileMenuData.map((item) => (

          <ProfileItem
            key={item.id}
            title={item.title}
            icon={item.icon}
            onPress={() => {

              if (item.title === 'Edit Profile') {

                navigation.navigate('EditProfile');

              } else {

                alert(item.title);
              }
            }}
          />

        ))}

        {/* LOGOUT BUTTON */}
        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
        >

          <Text style={styles.logoutText}>
            Logout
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

  profileInfo: {
    alignItems: 'center',
    marginTop: 20
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 10
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#fff'
  },

  email: {
    fontSize: 13,
    color: '#e0f2f1'
  },

  menuContainer: {
    padding: 15
  },

  logoutButton: {
    backgroundColor: '#f44336',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20
  },

  logoutText: {
    color: '#fff',
    fontWeight: 'bold'
  }

});