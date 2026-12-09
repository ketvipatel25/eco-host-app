import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
// import HomeScreen from './src/screens/HomeScreen';
// import DetailsScreen from './src/screens/DetailsScreen';
import StartingScreen from './src/screens/StartingScreen';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import MainTabNavigator from './src/navigation/MainTabNavigator';
import BookScreen from './src/screens/BookScreen';
import BookingConfirmScreen from './src/screens/BookingConfirmScreen';
import MyFavouriteFarms from './src/screens/MyFavouriteFarms';
import ProfileScreen from './src/screens/ProfileScreen';
import ProfileInfoScreen from './src/screens/ProfileInfoScreen';
import LoginScreen from './src/screens/LoginScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import BankAccountScreen from './src/screens/BankAccountScreen';
import ReviewsScreen from './src/screens/ReviewsScreen';
import CurrencyScreen from './src/screens/CurrencyScreen';
import HelpandSupportScreen from './src/screens/HelpandSupportScreen';
import BookingIssueScreen from './src/screens/BookingIssueScreen';
import FullDetailsScreen from './src/screens/FulllDetailsScreen';
import FilterScreen from './src/screens/FilterScreen';
const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}>
          {/* <Stack.Screen name="Home" component={HomeScreen} /> */}
          {/* <Stack.Screen name="Details" component={FullDetailsScreen} /> */}
          <Stack.Screen name="Starting" component={StartingScreen} />
          <Stack.Screen name="MainTabs" component={MainTabNavigator} />
          <Stack.Screen name="BookScreen" component={BookScreen} />
          <Stack.Screen
            name="BookingConfirmScreen"
            component={BookingConfirmScreen}
          />
          <Stack.Screen name="MyFavouriteFarms" component={MyFavouriteFarms} />
          <Stack.Screen name="Personalinfo" component={ProfileInfoScreen} />
          <Stack.Screen name="LoginScreen" component={LoginScreen} />
          <Stack.Screen
            name="NotificationScreen"
            component={NotificationScreen}
          />

          <Stack.Screen name="PaymentScreen" component={PaymentScreen} />
          <Stack.Screen
            name="BankAccountScreen"
            component={BankAccountScreen}
          />
          {/* <Stack.Screen name="PaymentScreen" component={PaymentScreen} /> */}
          <Stack.Screen name="ReviewsScreen" component={ReviewsScreen} />
          <Stack.Screen name="CurrencyScreen" component={CurrencyScreen} />
          <Stack.Screen name="Hepl&Support" component={HelpandSupportScreen} />
          <Stack.Screen
            name="BookingIssueScreen"
            component={BookingIssueScreen}
          />
          <Stack.Screen
            name="FullDetailsScreen"
            component={FullDetailsScreen}
          />
          <Stack.Screen name="FilterScreen" component={FilterScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
