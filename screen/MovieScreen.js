import {
      FlatList,
      Image,
      Text,
      TouchableOpacity,
      View,
      ScrollView,
      Linking
} from "react-native";
import { useState, useLayoutEffect, useContext } from "react";
import Fonts from '../Style/KurdishFont';
import * as ScreenOrientation from 'expo-screen-orientation';
import SeriesItem from '../components/SeriesItem'
import { StatusBar } from "expo-status-bar";
import Title from "../components/Title";
import Spinner from "react-native-loading-spinner-overlay";
import { AntDesign, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AddListConText } from "../store/addList-context";
import { changeTxt, changeType, isNetConnect, changeLable, AddListHandler, changeName } from "../components/Functions";
import { Platform } from "react-native";

//app
export default function MovieScreen({ route }) {
      const navigation = useNavigation();
      const ListCTX = useContext(AddListConText)
      const isList = ListCTX.isInList(route.params.id)
      //hooks
      const [videoUrl, setVideoUrl] = useState(route.params.url);
      const [seriesData, setSeriesData] = useState(route.params.series);
      const [isSeries, setIsSeries] = useState(false);
      const [type, setType] = useState(route.params.type);
      const [visible, setVisible] = useState(false);
      const userAgentFembed = `Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/111.0.4044.113 Safari/5370.36 Brave/5035`;
      //functions
      useLayoutEffect(() => {
            if (route.params.isSeries === 'true') {
                  const data = Object.keys(seriesData).map(key => ({
                        id: key,
                        ...seriesData[key],
                  }));
                  setSeriesData(data);
                  setIsSeries(true);
            }

      }, []);
      function PLayVideo(url, id, poster) {
            setVisible(true);
            let sliceUrl = "";
            if (url.includes("ok.ru")) {
                  let _okruArray = []
                  _okruArray = url.split("/");
                  const videoID = _okruArray[_okruArray.length - 1]
                  const apiUrl = `https://ok.ru/dk?cmd=videoPlayerMetadata&mid=${videoID}`;

                  fetch(apiUrl, {
                        method: 'POST',
                        headers: {
                              'User-Agent': userAgentFembed,
                        }
                  })
                        .then((response) => response.json())
                        .then(data => {
                              setVisible(false);
                              const urls = data.videos[data.videos.length - 1].url;
                              NavigateToPlayer(urls, id, poster)
                        })
                        .catch(error => {
                              alert(error);
                        }).finally(() => {
                              setVisible(false);
                        })
            } else {

                  let _array = [];
                  _array = url.split("/")
                  sliceUrl = _array[_array.length - 1]
                  if (isNetConnect()) {
                        fetch(`https://www.fembed.com/api/source/${sliceUrl}`, {
                              method: "POST",

                              headers: {
                                    'User-Agent': Platform.OS === 'ios' && userAgentFembed
                              }
                        }).then((response) => response.json()).then((results) => {
                              setVisible(false);
                              const url = results.data[results.data.length - 1].file;
                              NavigateToPlayer(url, id, poster)

                        }).catch((e) => {
                              alert(e);
                        }).finally(() => {
                              setVisible(false);
                        });
                  } else {
                        alert('No Internet Connection')
                  }
            }
      }
      function NavigateToPlayer(_url, _id, _poster) {
            navigation.navigate('Player', {
                  url: _url,
                  id: _id,
                  poster: _poster
            });
      }
      useLayoutEffect(() => {
            navigation.addListener('focus', () => {
                  ScreenOrientation.unlockAsync();

            })
            changeType(route.params.type)
      })

      return (
            <View
                  className='bg-[#212121] flex-1 justify-center items-center'>
                  <ScrollView
                  >
                        <Spinner
                              key={route.params.id}
                              cancelable={true}
                              animation="fade"
                              visible={visible}
                              size={40}
                        />
                        <View>
                              <Image className='relative  min-w-full h-72 rounded-b-3xl drop-shadow-xl' resizeMode="cover" source={{
                                    uri: route.params.imgUrl
                              }} />
                              <View className='absolute bottom-2 right-3 bg-[#121212] p-3 border border-red-500 rounded-2xl
                              flex items-center'>
                                    <Text style={Fonts.font} className='text-red-300 text-sm'>{changeType(type)}</Text>
                              </View>
                        </View>
                        <View className='absolute top-10 left-6  flex-row space-x-5'>
                              <TouchableOpacity onPress={() => navigation.goBack()} className='bg-white relative w-10 rounded-full border border-red-300'>
                                    <View className='absolute inset-0 ml-2.5 flex justify-center items-center'>

                                          <MaterialIcons name="arrow-back-ios" size={30} color='red' />
                                    </View>
                              </TouchableOpacity>
                              <TouchableOpacity
                                    onPress={() => AddListHandler(route.params.id, isList, ListCTX.addTolist, ListCTX.removeFromList)}
                              ><MaterialIcons name={isList ? 'favorite' : 'favorite-outline'} color='red' size={40} /></TouchableOpacity>
                        </View>
                        <View className='flex-row m-5'>
                              <Image className='w-28 h-40 rounded-xl' source={{ uri: route.params.img2 }} />

                              <View className='flex-col w-[60%] justify-evenly ml-5'>

                                    <Text numberOfLines={1} style={Fonts.font} className='text-white capitalize text-base'>{route.params.title}</Text>
                                    <Text
                                          style={Fonts.font}
                                          className='text-white text-left capitalize text-sm'>{changeLable(route.params.lable)}</Text>
                                    <Text style={Fonts.font} className='text-red-600 capitalize text-sm'>{route.params.year}</Text>
                                    <TouchableOpacity onPress={() => Linking.openURL('https://instagram.com/' + route.params.username)} className='w-[20px] '>
                                          <AntDesign name="instagram" size={20} color='red' />
                                    </TouchableOpacity>
                              </View>
                        </View>

                        <View className="justify-center items-center">
                              <TouchableOpacity onPress={() => PLayVideo(route.params.url, route.params.id, route.params.imgUrl)}
                                    className='bg-red-600 justify-center items-center flex-row p-3 w-[90%] rounded-xl'
                              >
                                    <MaterialCommunityIcons name="play-outline" size={20} color='white' />
                                    <Text style={Fonts.font} className='text-white text-sm'>تەماشەکرن</Text>
                              </TouchableOpacity>
                        </View>
                        <View className='mt-[20px] mb-[5px]'>
                              <Title name={'book-check'} text={"کورتیەک"} />
                        </View>

                        <View className='bg-[#121212] items-center justify-center rounded-xl p-4 m-4'>
                              <Text style={Fonts.font} className='text-white text-center text-base leading-9'>{route.params.desc}</Text>
                        </View>
                        {isSeries && <Title name={'movie'} text={changeTxt(route.params.Txt)} />}
                        {isSeries && <FlatList
                              overScrollMode='never'
                              showsHorizontalScrollIndicator={false}
                              fadingEdgeLength={100}
                              disableVirtualization
                              alwaysBounceVertical={false}
                              alwaysBounceHorizontal={false}
                              data={seriesData}
                              horizontal={true}
                              contentContainerStyle={{
                                    marginTop: 10
                              }}
                              initialNumToRender={2}
                              keyExtractor={(item, index) => index.toString()}
                              renderItem={(itemData) => (
                                    <SeriesItem
                                          onPress={() => PLayVideo(itemData.item.URl, itemData.item.id, route.params.imgUrl)}
                                          imgUrl={route.params.imgUrl}
                                          title={changeName(itemData.item.Name.toLowerCase())}
                                    />
                              )}
                        />}
                  </ScrollView>
                  <StatusBar style="inverted" animated hideTransitionAnimation="" />
            </View>
      )
}