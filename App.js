import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import MovieScreen from './screen/MovieScreen';
import Player from './screen/Player';
import { useFonts } from 'expo-font';
import BottomNavigation from './screen/BottomNavigation';
import NoWifi from './screen/NoWifi';
import 'expo-dev-client';
import isNetConnect from './components/isNet';
import ListProvider from './store/addList-context';
export default function App() {

  const [isFontLoaded] = useFonts({
    "rabar": require('./font/rabar.ttf'),
  })
  if (!isFontLoaded) {
    return isFontLoaded;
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