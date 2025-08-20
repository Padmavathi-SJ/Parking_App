// src/screens/HomeScreen.js
import React, { useState } from 'react';
import styles from './HomeScreenStyles';
import { View, Text, TouchableOpacity, SafeAreaView, StyleSheet } from 'react-native';
import Sidebar from '../components/Sidebar/Sidebar';
import HamburgerMenu from '../components/Sidebar/HamburgerMenu';

const HomeScreen = ({ userData, navigateTo }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  const handleMenuItemPress = (screen) => {
    if (screen === 'Logout') {
      navigateTo('Login');
    } else {
      navigateTo(screen);
    }
    setSidebarVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <HamburgerMenu onPress={toggleSidebar} />
          <Text style={styles.headerTitle}>Dashboard</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Welcome!</Text>
          {userData && (
            <View style={styles.userInfo}>
              <Text style={styles.userText}>Hello, {userData.name}</Text>
              <Text style={styles.userText}>Email: {userData.email}</Text>
            </View>
          )}
          
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={() => navigateTo('Login')}
          >
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        {/* Sidebar */}
        <Sidebar 
          isOpen={sidebarVisible} 
          onClose={() => setSidebarVisible(false)}
          onMenuItemPress={handleMenuItemPress}
        />
      </View>
    </SafeAreaView>
  );
};


export default HomeScreen;