import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MovieScreen from './screen/MovieScreen';
import Player from './screen/Player';
import { useFonts } from 'expo-font';
import BottomNavigation from './screen/BottomNavigation';
import NoWifi from './screen/NoWifi';
import { I18nManager } from 'react-native'
import 'expo-dev-client';
import isNetConnect from './components/isNet';
import ListProvider from './store/addList-context';
import { useEffect } from 'react';
import * as SpalshScreen from 'expo-splash-screen'
import AppLoading from 'expo-app-loading';
export default function App() {
  const [isFontLoaded] = useFonts({
    "rabar": require('./font/rabar.ttf'),
  })

  useEffect(() => {
    I18nManager.allowRTL(false);
    I18nManager.forceRTL(false);
  }, [isFontLoaded]);
  
  if (!isFontLoaded) {
    SpalshScreen.hideAsync();
    return <AppLoading autoHideSplash />;
  }
  const Stack = createNativeStackNavigator();
  return (
    <ListProvider>
      <NavigationContainer>
        {isNetConnect() ? <Stack.Navigator initialRouteName='Home'>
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
          :
          <Stack.Navigator initialRouteName='NoWifi'>
            <Stack.Screen options={{ headerShown: false }} name='NoWifi' component={() => (<NoWifi />)} />
          </Stack.Navigator>
        }

      </NavigationContainer>
    </ListProvider>
  )
}