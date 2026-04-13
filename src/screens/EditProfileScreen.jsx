import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import ProfileFormInput from '../components/ProfileFormInput';
import { profileData } from '../data/profileData';

export default function EditProfileScreen() {
  const [name, setName] = useState(profileData.name);
  const [email, setEmail] = useState(profileData.email);
  const [phone, setPhone] = useState(profileData.phone);

  const handleSave = () => {
    alert(`Saved:\n${name}\n${email}\n${phone}`);
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <Text style={styles.title}>Edit Profile</Text>
          <Ionicons name="person-circle-outline" size={30} color="#fff" />
        </View>

        {/* AVATAR */}
        <View style={styles.avatarContainer}>
          <Image
            source={{
              uri: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
            }}
            style={styles.avatar}
          />
          <Text style={styles.changePhoto}>Change Photo</Text>
        </View>
      </View>

      {/* FORM */}
      <View style={styles.formContainer}>
        <ProfileFormInput
          label="Full Name"
          value={name}
          onChangeText={setName}
          placeholder="Enter your name"
        />

        <ProfileFormInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
        />

        <ProfileFormInput
          label="Phone Number"
          value={phone}
          onChangeText={setPhone}
          placeholder="Enter your phone"
        />

        {/* SAVE BUTTON */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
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
    alignItems: 'center'
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff'
  },

  avatarContainer: {
    alignItems: 'center',
    marginTop: 20
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 10
  },

  changePhoto: {
    color: '#e0f2f1',
    fontSize: 13
  },

  formContainer: {
    padding: 15
  },

  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },

  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold'
  }
});