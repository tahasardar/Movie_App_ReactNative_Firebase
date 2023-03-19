import {
      FlatList,
      Image,
      Modal,
      Text,
      TouchableOpacity,
      View,
      ScrollView,
      Dimensions,
      Cop,
      Linking
} from "react-native";
import * as Clipboard from 'expo-clipboard'
import { useState, useEffect, useLayoutEffect, useContext } from "react";
import styles from '../Style/MovieScreenStyle';
import * as ScreenOrientation from 'expo-screen-orientation';
import modalStyle from "../Style/ModalStyle";
import SeriesItem from '../components/SeriesItem'
import { StatusBar } from "expo-status-bar";
import QualityItem from "../components/QualityItem";
import Title from "../components/Title";
import Spinner from "react-native-loading-spinner-overlay";
import { AntDesign, MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AddListConText } from "../store/addList-context";
import isNetConnect from "../components/isNet";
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
      const userAgent = `Mozilla/5.0 (Linux; Android 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/111.0.5563.57 Mobile Safari/537.36`;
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
                              'User-Agent': userAgent,
                        }
                  })
                        .then((response) => response.json())
                        .then(data => {
                              setVisible(false);
                              const urls = data.videos[data.videos.length - 1].url;
                              NavigateToPlayer(data.videos[data.videos.length - 1].url, id, poster)
                              // Clipboard.setStringAsync(urls).then((e) => {
                              //       alert(urls)
                              // })
                        })
                        .catch(error => {
                              alert(error);
                        }).finally(() => {
                              setVisible(false);
                        })
            } else {
                  let str = videoUrl + '';
                  let _array = [];
                  _array = str.split("/")
                  sliceUrl = _array[_array.length - 1]
                  if (isNetConnect()) {
                        fetch("https://www.fembed.com/api/source/" + sliceUrl, {
                              method: "POST",
                              headers: {
                                    'User-Agent': userAgentFembed
                              }
                        }).then((response) => response.json()).then((results) => {
                              setVisible(false);
                              const url = results.data[results.data.length - 1].file;
                              NavigateToPlayer(results.data[results.data.length - 1].file, id, poster)
                              // alert(url)
                              // Clipboard.setStringAsync(url).then((e) => {
                              //       alert(url)
                              // })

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
      function changeLable(label) {
            switch (label) {
                  case "Action":
                        label = "ئەکشن";
                        break;
                  case "Comedy":
                        label = "کومێدی";
                        break;
                  case "Turkish":
                        label = "تورکی";
                        break;
                  case "Cartoon":
                        label = "کارتوون";
                        break;
                  case "Horror":
                        label = "ترسناک";
                        break;
                  case "Romance":
                        label = "رومانسی";
                        break;
                  case "Hollywood":
                        label = "هولیود";
                        break;
                  case "Bollywood":
                        label = "بولیود";
                        break;
                  case "TV-show":
                        label = "زنجیرە";
                        break;
            }
            return label;
      }

      function AddToListHandler() {
            const ids = route.params.id;
            if (isList) {
                  ListCTX.removeFromList(ids)
            } else {
                  ListCTX.addTolist({ id: ids })

            }
      }


      function NavigateToPlayer(_url, _id, _poster) {
            navigation.navigate('Player', {
                  url: _url,
                  id: _id,
                  poster: _poster
            });
      }
      //translation
      useLayoutEffect(() => {

            navigation.addListener('focus', () => {
                  ScreenOrientation.unlockAsync();

            })
            switch (type) {
                  case 'TS-sorani':
                        setType('ژێرنڤیس سۆرانی');
                        break;
                  case 'Badini':
                        setType('بادینی');
                        break;
                  case 'Sorani':
                        setType('سۆرانی');
                        break;
                  case 'TS-badini':
                        setType('ژێرنڤیس بادینی');
                        break;
                  case 'Normal':
                        setType('ئوریجنال');
                        break;

            }
      })

      //fetching

      function changeTxt(txt) {
            switch (txt) {
                  case "TV-show":
                        txt = "زنجیرە";
                        break;
                  case "Parts":
                        txt = "پارت";
                        break;
                  case "Server":
                        txt = "سێرڤەر";
                        break;
                  case "final" || "Final":
                        txt = "دوماهیک";
                        break;
            }
            return txt;
      }



      function changeName(name) {
            let _name = '';
            if (name.includes('episode')) {
                  _name = name.replace('episode', 'خەلەکا');
            } else if (name.includes('final')) {
                  _name = name.replace('final', 'دوماهیک');

            }
            else if (name.includes('part')) {
                  _name = name.replace('part', 'پارت');
            }
            if (name.includes('perver')) {
                  _name = name.replace('perver ', 'سێرڤەر');
            }
            return _name;
      }

      return (
            <View
                  style={styles.colum}>
                  <ScrollView
                  >
                        <Spinner
                              key={route.params.id}
                              cancelable={true}
                              animation="fade"
                              visible={visible}
                              size={40}
                        />

                        <Image resizeMode="cover" style={styles.mainImg} source={{
                              uri: route.params.imgUrl
                        }} />
                        <View style={styles.type}>
                              <Text style={styles.textType}>{type}</Text>
                        </View>
                        <View className='absolute top-10 left-6  flex-row space-x-5'>
                              <TouchableOpacity onPress={() => navigation.goBack()} className='bg-white relative w-10 rounded-full border border-red-300'>
                                    <View className='absolute inset-0 ml-2.5 flex justify-center items-center'>

                                          <MaterialIcons name="arrow-back-ios" size={30} color='red' />
                                    </View>
                              </TouchableOpacity>
                              <TouchableOpacity
                                    // onLongPress={() => navigation.replace('Home')}
                                    onPress={AddToListHandler}
                              ><MaterialIcons name={isList ? 'favorite' : 'favorite-outline'} color='red' size={40} /></TouchableOpacity>
                        </View>

                        <View style={styles.row}>
                              <Image style={styles.secondImg} source={{ uri: route.params.img2 }} />

                              <View style={styles.colum2}>
                                    <Text  numberOfLines={1} style={styles.title}>{route.params.title}</Text>
                                    <Text  className='text-left' style={styles.title}>{changeLable(route.params.lable)}</Text>
                                    <Text  style={[styles.title, { color: "red" }]}>{route.params.year}</Text>
                                    <TouchableOpacity onPress={() => Linking.openURL('https://instagram.com/' + route.params.username)} className='w-[20px] '>
                                          <AntDesign name="instagram" size={20} color='red' />
                                    </TouchableOpacity>
                              </View>
                        </View>

                        <View style={styles.centerItem}>
                              <TouchableOpacity onPress={() => PLayVideo(route.params.url, route.params.id, route.params.imgUrl)} style={styles.btnWatch}>
                                    <MaterialCommunityIcons name="play-outline" size={20} color='white' />
                                    <Text style={styles.btnText}>تەماشەکرن</Text>
                              </TouchableOpacity>
                        </View>
                        <View style={{
                              justifyContent: 'center',
                              marginTop: 20,
                              alignItems: 'center',

                        }}>



                        </View>
                        <Title name={'book-check'} text={"کورتیەک"} />

                        <View style={styles.descContainer}>
                              <Text style={styles.descText}>{route.params.desc}</Text>
                        </View>
                        {isSeries && <Title name={'movie'} text={changeTxt(route.params.Txt)} />}
                        {isSeries && <FlatList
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