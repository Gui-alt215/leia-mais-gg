// App.js
import React from 'react';
import { StatusBar } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { LibraryProvider } from './src/context/LibraryContext';

export default function App() {
  return (
    <AuthProvider>
      <LibraryProvider>
        <StatusBar barStyle="light-content" />
        <RootNavigator />
      </LibraryProvider>
    </AuthProvider>
  );
}
