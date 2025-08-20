import React from 'react';
import { TextInput, View, Text } from 'react-native';
import styles from './InputStyles';

const Input = ({ label, value, onChangeText, placeholder, secureTextEntry, error }) => {
  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <TextInput
        style={[styles.input, error && styles.inputError]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        secureTextEntry={secureTextEntry}
        autoCapitalize="none"
        placeholderTextColor="#999"
        // Add text color to ensure visibility
        color="#333" // This ensures the input text is dark and visible
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

export default Input;