// src/navigation/RootNavigator.js
import React, { useContext } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import colors from '../theme/colors';
import { AuthContext } from '../context/AuthContext';

// Auth & onboarding
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';
import GenreSelectionScreen from '../screens/onboarding/GenreSelectionScreen';
import ProfileSetupScreen from '../screens/onboarding/ProfileSetupScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// User
import HomeScreen from '../screens/user/HomeScreen';
import GenresScreen from '../screens/user/GenresScreen';
import BookDetailScreen from '../screens/user/BookDetailScreen';
import ReservationsScreen from '../screens/user/ReservationsScreen';
import ProfileScreen from '../screens/user/ProfileScreen';
import SearchScreen from '../screens/user/SearchScreen';
import GenreCategoryScreen from '../screens/user/GenreCategoryScreen';

// Librarian
import LibrarianDashboardScreen from '../screens/librarian/LibrarianDashboardScreen';
import ManageBooksScreen from '../screens/librarian/ManageBooksScreen';
import BookFormScreen from '../screens/librarian/BookFormScreen';
import ReservationsAdminScreen from '../screens/librarian/ReservationsAdminScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const darkTheme = {
  colors: {
    background: colors.background,
    card: colors.surface,
    primary: colors.primary,
    text: colors.text,
    muted: colors.muted,
  },
};

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="GenreSelection" component={GenreSelectionScreen} />
      <Stack.Screen name="ProfileSetup" component={ProfileSetupScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

function UserTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: darkTheme.colors.card,
          borderTopColor: '#000',
        },
        tabBarActiveTintColor: darkTheme.colors.primary,
        tabBarInactiveTintColor: darkTheme.colors.muted,
        tabBarIcon: ({ color, size }) => {
          let icon = 'home';

          if (route.name === 'Home') icon = 'home';
          if (route.name === 'Explore') icon = 'grid';
          if (route.name === 'Agendas') icon = 'calendar';
          if (route.name === 'Profile') icon = 'person';

          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={GenresScreen} />
      <Tab.Screen name="Agendas" component={ReservationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function LibrarianTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: darkTheme.colors.card,
          borderTopColor: '#000',
        },
        tabBarActiveTintColor: darkTheme.colors.primary,
        tabBarInactiveTintColor: darkTheme.colors.muted,
        tabBarIcon: ({ color, size }) => {
          let icon = 'home';
          if (route.name === 'Painel') icon = 'speedometer';
          if (route.name === 'Livros') icon = 'book';
          if (route.name === 'AgendamentosAdm') icon = 'time';
          if (route.name === 'PerfilBib') icon = 'person-circle';
          return <Ionicons name={icon} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Painel" component={LibrarianDashboardScreen} />
      <Tab.Screen name="Livros" component={ManageBooksScreen} />
      <Tab.Screen
        name="AgendamentosAdm"
        component={ReservationsAdminScreen}
        options={{ title: 'Agendamentos' }}
      />
      <Tab.Screen
        name="PerfilBib"
        component={ProfileScreen}
        options={{ title: 'Perfil' }}
      />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { user, loadingInitial } = useContext(AuthContext);

  if (loadingInitial) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: colors.background,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {!user ? (
        <AuthStack />
      ) : user.role === 'librarian' ? (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="LibrarianTabs" component={LibrarianTabs} />
          <Stack.Screen name="BookForm" component={BookFormScreen} />
          <Stack.Screen name="BookDetails" component={BookDetailScreen} />
          {/* Explorar por gênero também disponível para bibliotecário */}
          <Stack.Screen name="ExploreGenre" component={GenreCategoryScreen} />
        </Stack.Navigator>
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="UserTabs" component={UserTabs} />
          <Stack.Screen name="Search" component={SearchScreen} />
          {/* ✅ tela de lista de livros por gênero */}
          <Stack.Screen name="ExploreGenre" component={GenreCategoryScreen} />
          <Stack.Screen name="BookDetails" component={BookDetailScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
}
