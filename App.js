import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MovieScreen from './screen/MovieScreen';
import Player from './screen/Player';
import { useFonts } from 'expo-font';
import * as Net from 'expo-network';
import AppLoading from 'expo-app-loading';
import BottomNavigation from './screen/BottomNavigation';
import { useEffect, useState } from 'react';
import NoWifi from './screen/NoWifi';
import { firebase } from './Firebase';
import { Platform } from 'react-native';
export default function App() {
  const [isnet, setIsnet] = useState()
  const [isCheck, setIsCheck] = useState(true);
  const [published, setPublished] = useState(false);
  useEffect(() => {
    if (Net.NetworkStateType.CELLULAR || Net.NetworkStateType.WIFI) {
      setIsnet(true);
      firebase.database().ref('taha').once('value').then((snapshot) => {
        const item = snapshot.val();
        const datas = Object.keys(item).map(key => ({
          id: key,
          ...item[key]
        }));
        if (datas[0].isPublish === 'yes') {
          setPublished(true);
        } else {
          setPublished(false);
        }
      }).finally((e) => {
        firebase.database().ref('taha').off();
      })
    } else {
      setIsCheck(false);
      setIsnet(false);
    }
  }, [isCheck])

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
        {isnet ? <Stack.Navigator initialRouteName='Home'>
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
            <Stack.Screen options={{ headerShown: false }} name='NoWifi' component={() => (<NoWifi checkNet={() => setIsCheck(true)} />)} />
          </Stack.Navigator>
        }

      </NavigationContainer>
    </SafeAreaProvider>
  )
}