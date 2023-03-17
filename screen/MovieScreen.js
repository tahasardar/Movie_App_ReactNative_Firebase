import {
      FlatList,
      Image,
      Modal,
      Text,
      TouchableOpacity,
      View,
      ScrollView,
      Dimensions,
} from "react-native";
import { useState, useEffect, useLayoutEffect, useContext } from "react";
import styles from '../Style/MovieScreenStyle';
import * as ScreenOrientation from 'expo-screen-orientation';
import modalStyle from "../Style/ModalStyle";
import SeriesItem from '../components/SeriesItem'
import { StatusBar } from "expo-status-bar";
import QualityItem from "../components/QualityItem";
import Title from "../components/Title";
import Spinner from "react-native-loading-spinner-overlay";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { AddListConText } from "../store/addList-context";
import isNetConnect from "../components/isNet";
//app
export default function MovieScreen({ route }) {
      const navigation = useNavigation();
      const ListCTX = useContext(AddListConText)
      const isList = ListCTX.isInList(route.params.id)
      //hooks
      const screenWidth = Dimensions.get('window').width;
      const [videoUrl, setVideoUrl] = useState(route.params.url);
      const [isVisible, setIsVisible] = useState(false);
      const [seriesData, setSeriesData] = useState(route.params.series);
      const [fembedID, setFembedID] = useState('');
      const [isSeries, setIsSeries] = useState(false);
      const [data, setData] = useState([]);
      const [isLoad, setIsLoad] = useState(false);
      const [type, setType] = useState(route.params.type);
      const [start, setStart] = useState(false)
      const [visible, setVisible] = useState(false);
      //functions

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
            // alert(ids);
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
      useEffect(() => {
            if (route.params.isSeries === 'true') {
                  //push id to each data
                  const data = Object.keys(seriesData).map(key => ({
                        id: key,
                        ...seriesData[key],
                  }));
                  setSeriesData(data);
                  setIsSeries(true);
            }
            let sliceUrl = "";
            if (videoUrl.includes("ok.ru")) {
                  sliceUrl = videoUrl.replace('video', 'videoembed');
                  setVideoUrl(sliceUrl);
                  if (!isNetConnect()) {
                        alert('no net')
                  }
            } else {
                  let str = videoUrl + '';
                  let _array = [];
                  _array = str.split("/")
                  sliceUrl = _array[_array.length - 1]
                  if (isNetConnect()) {
                        fetch("https://www.fembed.com/api/source/" + sliceUrl, {
                              method: "POST",
                        }).then((response) => response.json()).then((results) => {
                              const _data = results.data;
                              const newData = Object.keys(_data).map(key => ({
                                    id: key,
                                    ..._data[key]
                              }));
                              setData(newData);
                              if (start) {
                                    setIsVisible(true);
                                    setStart(false)
                              }


                        }).catch((e) => {
                              console.log(e);
                        }).finally(() => {
                              setVisible(false);
                        });
                  } else {
                        alert('No Internet Connection')
                  }
            }
      }, [isLoad]);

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

      function changeUrl(url, ids) {
            if (url.includes("ok.ru")) {
                  const embedUrl = url.replace('video', 'videoembed');
                  NavigateToPlayer(embedUrl, ids, route.params.imgUrl)
            } else {
                  setFembedID(ids);
                  setVisible(true);
                  setVideoUrl(url);
                  setData([]);
                  setIsLoad(!isLoad);
                  setStart(true);
            }
      }

      function FembedNavigate(itemdata) {
            setIsVisible(false);
            NavigateToPlayer(itemdata.item.file, fembedID, route.params.imgUrl);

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
                              cancelable={false}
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
                              <TouchableOpacity onPress={() => navigation.goBack()} className='border-gray-200 border bg-white pl-2.5 py-1 rounded-full items-center justify-center flex'>
                                    <MaterialIcons name="arrow-back-ios" size={30} color='red' />
                              </TouchableOpacity>
                              <TouchableOpacity
                                    // onLongPress={() => navigation.replace('Home')}
                                    onPress={AddToListHandler}
                              ><MaterialIcons name={isList ? 'favorite' : 'favorite-outline'} color='red' size={40} /></TouchableOpacity>
                        </View>

                        <View style={styles.row}>
                              <Image style={styles.secondImg} source={{ uri: route.params.img2 }} />
                              <View style={styles.colum2}>
                                    <Text allowFontScaling={false} numberOfLines={1} style={styles.title}>{route.params.title}</Text>
                                    <Text allowFontScaling={false} className='text-left' style={styles.title}>{changeLable(route.params.lable)}</Text>
                                    <Text allowFontScaling={false} style={[styles.title, { color: "red" }]}>{route.params.year}</Text>

                              </View>
                        </View>

                        <View style={styles.centerItem}>
                              <TouchableOpacity onPress={() => changeUrl(route.params.url, route.params.id)} style={styles.btnWatch}>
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
                        <Modal visible={isVisible}
                              transparent
                              animationType="slide"
                              onRequestClose={() => setIsVisible(false)}
                        >
                              <View style={styles.modal}>
                                    <View style={modalStyle.view1}>

                                          <FlatList
                                                ListHeaderComponent={() => (
                                                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                                            <TouchableOpacity
                                                                  style={{ padding: 5 }}
                                                                  onPress={() => setIsVisible(false)}
                                                            >
                                                                  <MaterialCommunityIcons name="close-outline" size={screenWidth * 0.06} color={'red'} />

                                                            </TouchableOpacity>
                                                            <Text style={modalStyle.titleText}>کوالێتیێ بهەلبژێرە</Text>
                                                      </View>
                                                )}
                                                data={data}
                                                keyExtractor={(item, index) => index.toString()}
                                                renderItem={(itemdata) => (
                                                      <QualityItem onPress={() => FembedNavigate(itemdata)} text={itemdata.item.label} />
                                                )} />
                                    </View>
                              </View>
                        </Modal>
                        {isSeries ? <Title name={'movie'} text={changeTxt(route.params.Txt)} /> : null}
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
                                          onPress={() => changeUrl(itemData.item.URl, itemData.item.id)}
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