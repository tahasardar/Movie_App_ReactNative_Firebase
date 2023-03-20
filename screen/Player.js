import { StatusBar } from "expo-status-bar";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Video } from 'expo-av';
import * as  ScreenOrientation from 'expo-screen-orientation';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, BackHandler, ActivityIndicator } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
import AppLoading from "expo-app-loading";
import { Platform } from 'react-native'
export default function Player({ route }) {
      const storeData = async (value) => {
            try {
                  await AsyncStorage.setItem(key, value)
            } catch (e) {
                  console.warn(e);
            }
      }

      const getData = async () => {
            try {
                  const value = await AsyncStorage.getItem(key)
                  if (value !== null) {
                        setDuration(Number(value))
                  }
            } catch (e) {
                  console.warn(e);
            }
      }
      //useState
      const [isLoaded, setIsLoaded] = useState(false);
      const navigation = useNavigation();
      const [status, setStatus] = useState();
      const [Duration, setDuration] = useState(0)
      const [isFirst, setIsFirst] = useState(true)
      const [HideControll, setHideControll] = useState(true)
      const [key, setKey] = useState(route.params.id)
      const [videoUrl, setVideoUrl] = useState(route.params.url)
      //variables
      const handleFullscreenUpdate = () => {
            ScreenOrientation.lockAsync(ScreenOrientation.Orientation.PORTRAIT_UP);
      };
      useLayoutEffect(() => {
            getData();

      }, [])
      useEffect(() => {
            BackHandler.addEventListener('hardwareBackPress', (e) => {
                  setIsLoaded(!isLoaded);

            })
      }, [])
      useEffect(() => {
            navigation.addListener('blur', () => {
                  if (status == undefined || status == null) {
                        setStatus('0');
                  } else {
                        storeData(status + '');
                  }
            })
      }, [isLoaded])

      return (
            <SafeAreaView style={{ backgroundColor: 'black', flex: 1 }}>
                  <StatusBar hidden />

                  {!isFirst ?

                        Platform.OS === "android" &&
                        <Spinner
                              color='red'
                              size={50}
                              cancelable
                              animation="fade"
                              visible={!isLoaded}
                        /> : Platform.OS === "ios" ? <Spinner
                              color='red'
                              size={50}
                              cancelable
                              animation="fade"
                              visible={true}
                        /> : <ActivityIndicator color='red' size={30} />

                  }


                  <Video
                        onPlaybackStatusUpdate={(s) => {
                              setStatus(s.positionMillis);

                              if (s.isPlaying) {
                                    setIsLoaded(true)
                                    setIsFirst(false);
                              } else if (s.isBuffering && s.shouldPlay) {
                                    setIsLoaded(false)
                              }

                        }}
                        source={{ uri: videoUrl }}
                        positionMillis={Duration}
                        usePoster
                        key={key}
                        posterSource={{ uri: route.params.poster }}
                        style={{ flex: 1, width: '100%' }}
                        useNativeControls
                        onFullscreenUpdate={handleFullscreenUpdate}
                        shouldPlay
                        resizeMode={'contain'}
                  ></Video>

            </SafeAreaView>
      )
}