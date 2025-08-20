import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import styles from './SidebarStyles';

const Sidebar = ({ isOpen, onClose, onMenuItemPress }) => {
  const menuItems = [
    { id: 1, title: 'Dashboard', icon: '📊', screen: 'Dashboard' },
    { id: 2, title: 'Add Entry', icon: '➕', screen: 'AddEntry' },
    { id: 3, title: 'Logout', icon: '🚪', screen: 'Logout', isDestructive: true },
  ];

  const handleMenuItemPress = (item) => {
    if (item.screen === 'Logout') {
      Alert.alert(
        'Logout',
        'Are you sure you want to logout?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'Logout',
            style: 'destructive',
            onPress: () => {
              onMenuItemPress('Login');
              onClose();
            },
          },
        ]
      );
    } else {
      onMenuItemPress(item.screen);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <View style={styles.overlay}>
      {/* REMOVED: <StatusBar backgroundColor="rgba(0,0,0,0.5)" /> */}
      <TouchableOpacity style={styles.overlayTouchable} onPress={onClose} activeOpacity={1}>
        <View style={styles.sidebar}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Menu</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeIcon}>×</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView style={styles.menuContainer}>
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuItem, item.isDestructive && styles.destructiveMenuItem]}
                onPress={() => handleMenuItemPress(item)}
                activeOpacity={0.7}
              >
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={[styles.menuText, item.isDestructive && styles.destructiveText]}>
                  {item.title}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>App Version 1.0.0</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default Sidebar;