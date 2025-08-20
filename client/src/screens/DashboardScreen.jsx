import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import HamburgerMenu from '../components/Sidebar/HamburgerMenu';
import Sidebar from '../components/Sidebar/Sidebar';
import styles from './DashboardScreenStyles';

const DashboardScreen = ({ navigateTo }) => {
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
          <Text style={styles.title}>Dashboard</Text>
          <Text style={styles.subtitle}>Your analytics and overview will appear here.</Text>
          
          <TouchableOpacity 
            style={styles.button}
            onPress={() => navigateTo('AddEntry')}
          >
            <Text style={styles.buttonText}>Go to Add Entry</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigateTo('Home')}
          >
            <Text style={styles.backButtonText}>Back to Home</Text>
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

export default DashboardScreen;