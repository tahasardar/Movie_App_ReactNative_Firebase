import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MovieScreen from './screen/MovieScreen';
import Player from './screen/Player';
import * as Font from 'expo-font';
import BottomNavigation from './screen/BottomNavigation';
import { I18nManager } from 'react-native'
import 'expo-dev-client';
import { isNetConnect } from './components/Functions';
import ListProvider from './store/addList-context';
import { useEffect, useState } from 'react';
import AppLoading from 'expo-app-loading';
import NoWifiModal from './components/NoWifiModal';
import * as SplashScreen from 'expo-splash-screen';
SplashScreen.preventAutoHideAsync();
export default function App() {
  const [isnet, setIsnet] = useState(true);
  const [isFontLoaded] = Font.useFonts({
    "rabar": require('./font/rabar.ttf'),
  })

  useEffect(() => {
    I18nManager.allowRTL(false);
    I18nManager.forceRTL(false);
    if (!isNetConnect()) {
      setIsnet(false);
    }
    SplashScreen.preventAutoHideAsync();
    setTimeout(async () => {
      await SplashScreen.hideAsync();
    }, 2000);
  }, []);


  if (!isFontLoaded) {
    return <AppLoading />;
  }
  const Stack = createNativeStackNavigator();
  return (
    <ListProvider>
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
      <NoWifiModal onPress={() => setVisible(false)} isvisible={!isnet} />
    </ListProvider>
  )
}