import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Login from './src/components/Auth/Login';
import Signup from './src/components/Auth/Signup';
import HomeScreen from './src/screens/HomeScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import AddEntryScreen from './src/screens/AddEntryScreen';

// Define ErrorBoundary outside of the App component
const ErrorBoundary = ({ children }) => {
  try {
    return children;
  } catch (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Error in component: {error.message}</Text>
      </View>
    );
  }
};

const App = () => {
  const [currentScreen, setCurrentScreen] = useState('Login');
  const [screenData, setScreenData] = useState(null);

  // Navigation function
  const navigateTo = (screen, data = null) => {
    if (data) setScreenData(data);
    setCurrentScreen(screen);
  };

  // Render the appropriate screen based on currentScreen state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'Login':
        return (
          <ErrorBoundary>
            <Login navigateTo={navigateTo} />
          </ErrorBoundary>
        );
      case 'Signup':
        return (
          <ErrorBoundary>
            <Signup navigateTo={navigateTo} />
          </ErrorBoundary>
        );
      case 'Home':
        return (
          <ErrorBoundary>
            <HomeScreen navigateTo={navigateTo} userData={screenData} />
          </ErrorBoundary>
        );
      case 'Dashboard':
        return (
          <ErrorBoundary>
            <DashboardScreen navigateTo={navigateTo} />
          </ErrorBoundary>
        );
      case 'AddEntry':
        return (
          <ErrorBoundary>
            <AddEntryScreen navigateTo={navigateTo} />
          </ErrorBoundary>
        );
      default:
        return (
          <ErrorBoundary>
            <Login navigateTo={navigateTo} />
          </ErrorBoundary>
        );
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {renderScreen()}
    </View>
  );
};

export default App;