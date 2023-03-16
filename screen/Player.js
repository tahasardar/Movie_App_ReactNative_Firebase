import { WebView } from 'react-native-webview';
import { StatusBar } from "expo-status-bar";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Video, } from 'expo-av';
import * as  ScreenOrientation from 'expo-screen-orientation';
import { useState, useEffect, useLayoutEffect } from 'react';
import HTML from '../components/Html';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView, BackHandler, ActivityIndicator } from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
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
      const [key, setKey] = useState(route.params.id)
      //variables
      const agent = `Mozilla/5.0 (Macintosh; Intel Mac OS X 13_2_1) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/111.0.0.0 Safari/537.36`;
      const handleFullscreenUpdate = () => {
            ScreenOrientation.lockAsync(ScreenOrientation.Orientation.PORTRAIT_UP);

      };
      useLayoutEffect(() => {
            // alert(key)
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
                  {route.params.url.includes('ok.ru') ?
                        <WebView
                              source={{ html: HTML(route.params.url) }}
                              userAgent={agent}
                              scalesPageToFit
                              scrollEnabled={false}
                              style={{ backgroundColor: 'black' }}
                              allowsFullscreenVideo
                        /> :
                        <>
                              {!isFirst ?

                                    <Spinner
                                          color='red'
                                          size={50}
                                          cancelable
                                          visible={!isLoaded}
                                    /> :
                                    <ActivityIndicator color='red' size={30} />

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
                                    source={{ uri: route.params.url }}
                                    positionMillis={Duration}
                                    usePoster
                                    key={key}
                                    posterSource={{ uri: route.params.poster }}
                                    style={{ flex: 1, width: '100%' }}
                                    useNativeControls
                                    onFullscreenUpdate={handleFullscreenUpdate}
                                    shouldPlay
                                    resizeMode={'contain'}
                              />

                        </>
                  }
            </SafeAreaView>
      )
}