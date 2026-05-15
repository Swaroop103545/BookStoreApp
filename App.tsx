
import 'react-native-gesture-handler';
import React from 'react';
import { View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider, useSelector } from 'react-redux';
import { store, RootState } from './src/redux/store';
import RegisterScreen from './src/screens/RegisterScreen';
import BookList from './src/screens/BookList';
import BookDetails from './src/screens/BookDetails';
import Reader from './src/screens/Reader';
import Bookshelf from './src/screens/Bookshelf';
import StreakDashboard from './src/screens/StreakDashboard';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const HomeTab = () => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#007AFF',
      tabBarInactiveTintColor: '#999',
    }}
  >
    <Tab.Screen
      name="Discovery"
      component={BookList}
      options={{
        tabBarLabel: 'Discovery',
        tabBarIcon: ({ color }) => <View style={{ width: 24, height: 24, backgroundColor: color, borderRadius: 4 }} />,
      }}
    />
    <Tab.Screen
      name="Bookshelf"
      component={Bookshelf}
      options={{
        tabBarLabel: 'Bookshelf',
        tabBarIcon: ({ color }) => <View style={{ width: 24, height: 24, backgroundColor: color, borderRadius: 4 }} />,
      }}
    />
    <Tab.Screen
      name="Streak"
      component={StreakDashboard}
      options={{
        tabBarLabel: 'Streak',
        tabBarIcon: ({ color }) => <View style={{ width: 24, height: 24, backgroundColor: color, borderRadius: 4 }} />,
      }}
    />
  </Tab.Navigator>
);

const MainStack = () => (
  <Stack.Navigator>
    <Stack.Group screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Home"
        component={HomeTab}
        options={{ headerShown: false }}
      />
    </Stack.Group>
    <Stack.Group screenOptions={{ headerShown: false, presentation: 'modal' }}>
      <Stack.Screen
        name="BookDetailsScreen"
        component={BookDetails}
        options={{ title: 'Book Details' }}
      />
      <Stack.Screen
        name="ReaderScreen"
        component={Reader}
        options={{ title: 'Reading' }}
      />
    </Stack.Group>
  </Stack.Navigator>
);

const RootNavigator = () => {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <MainStack />
      ) : (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Onboarding" component={RegisterScreen} />
        </Stack.Navigator>
      )}
    </NavigationContainer>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
};

export default App;