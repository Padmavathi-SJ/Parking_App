// src/components/Sidebar/HamburgerMenu.js
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import styles from './HamburgerMenuStyles';

const HamburgerMenu = ({ onPress }) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container} activeOpacity={0.7}>
      <View style={styles.line} />
      <View style={styles.line} />
      <View style={styles.line} />
    </TouchableOpacity>
  );
};

export default HamburgerMenu;