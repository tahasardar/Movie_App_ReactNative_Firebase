import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MovieScreen from './screen/MovieScreen';
import Player from './screen/Player';
import { useFonts } from 'expo-font';
import AppLoading from 'expo-app-loading';
import 'expo-dev-client';
// import * as Admob from 'expo-ads-admob';
import BottomNavigation from './screen/BottomNavigation';
export default function App() {
  let [isFontLoaded] = useFonts({
    "rabar": require('./font/rabar.ttf'),
  })
  if (!isFontLoaded) {
    return <AppLoading />
  }
  const Stack = createNativeStackNavigator();
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Home'>
          <Stack.Screen
            options={{
              headerShown: false
            }}
            name='Home' component={BottomNavigation} />
          <Stack.Screen

            options={{
              headerShown: false
            }}
            name='Movie' component={MovieScreen} />
          <Stack.Screen
            options={{
              headerShown: true
            }}
            name='Player' component={Player} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}