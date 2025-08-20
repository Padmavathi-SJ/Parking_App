import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, TextInput } from 'react-native';
import HamburgerMenu from '../components/Sidebar/HamburgerMenu';
import Sidebar from '../components/Sidebar/Sidebar';
import styles from './AddEntryScreenStyles';

const AddEntryScreen = ({ navigateTo }) => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [entry, setEntry] = useState('');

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

  const handleAddEntry = () => {
    // Handle adding entry logic here
    console.log('Adding entry:', entry);
    setEntry('');
    alert('Entry added successfully!');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <HamburgerMenu onPress={toggleSidebar} />
          <Text style={styles.headerTitle}>Add Entry</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Main Content */}
        <View style={styles.content}>
          <Text style={styles.title}>Add New Entry</Text>
          
          <TextInput
            style={styles.input}
            value={entry}
            onChangeText={setEntry}
            placeholder="Enter your entry here..."
            multiline
            numberOfLines={4}
            placeholderTextColor="#999"
          />
          
          <TouchableOpacity 
            style={[styles.button, !entry && styles.buttonDisabled]}
            onPress={handleAddEntry}
            disabled={!entry}
          >
            <Text style={styles.buttonText}>Add Entry</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigateTo('Dashboard')}
          >
            <Text style={styles.backButtonText}>Back to Dashboard</Text>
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

export default AddEntryScreen;