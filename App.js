import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MovieScreen from './screen/MovieScreen';
import Player from './screen/Player';
import { useFonts } from 'expo-font';
import AppLoading from 'expo-app-loading';
import BottomNavigation from './screen/BottomNavigation';
import { AdMobRewarded } from 'expo-ads-admob'
import { useEffect, useState } from 'react';
export default function App() {
  const reward = async () => {
    await AdMobRewarded.setAdUnitID('ca-app-pub-5436501513297629/3203754005'); // Test ID, Replace with your-admob-unit-id
    try {
      await AdMobRewarded.requestAdAsync();
      setTimeout(() => {
        AdMobRewarded.showAdAsync();
        AdMobRewarded.dismissAdAsync();
      }, 5000);
      AdMobRewarded.dismissAdAsync();
    } catch (e) {
      AdMobRewarded.dismissAdAsync();
    }
  }
  useEffect(() => {
    reward();

  }, [])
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
              headerShown: false
            }}
            name='Player' component={Player} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}