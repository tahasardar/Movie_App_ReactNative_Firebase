import {
      FlatList,
      Image,
      Modal,
      Text,
      TouchableOpacity,
      View,
      ScrollView,
      SafeAreaView,
      Dimensions,
      PixelRatio,
      Platform
} from "react-native";
import { useState, useEffect } from "react";
import styles from '../Style/MovieScreenStyle';
import modalStyle from "../Style/ModalStyle";
import SeriesItem from "../Component/SeriesItem";
import { StatusBar } from "expo-status-bar";
import QualityItem from "../Component/QualityItem";
import Title from "../Component/Title";
import Spinner from "react-native-loading-spinner-overlay";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import {
      AdMobBanner,
      AdMobInterstitial,
} from 'expo-ads-admob';
export default function MovieScreen({ route, navigation }) {
      const initial = async () => {
            await AdMobInterstitial.setAdUnitID('ca-app-pub-5436501513297629/1151186178'); // Test ID, Replace with your-admob-unit-id
            try {
                  await AdMobInterstitial.requestAdAsync({ servePersonalizedAds: true });
                  await AdMobInterstitial.showAdAsync();
            } catch (e) {

            }

      }
      const screenWidth = Dimensions.get('window').width;
      const [videoUrl, setVideoUrl] = useState(route.params.url);
      const [mainUrl, setMainUrl] = useState(route.params.url);
      const [isVisible, setIsVisible] = useState(false);
      const [seriesData, setSeriesData] = useState(route.params.series);
      const [isOkru, setIsOkru] = useState(false);
      const [isSeries, setIsSeries] = useState(false);
      const [data, setData] = useState([]);
      const [isLoad, setIsLoad] = useState(false);
      const [type, setType] = useState(route.params.type);
      const [start, setStart] = useState(false)
      const [visible, setVisible] = useState(false);
      //fetching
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

      useEffect(() => {
            if (route.params.isSeries === 'true') {
                  const data = Object.keys(seriesData).map(key => ({
                        id: key,
                        ...seriesData[key],
                  }));
                  setSeriesData(data);
                  setIsSeries(true);
            }
            let slicedStr = "";
            if (videoUrl.includes("ok.ru")) {
                  slicedStr = videoUrl.replace('video', 'videoembed');
                  // setIsOkru(true);
                  setVideoUrl(slicedStr);
            } else {
                  slicedStr = videoUrl.substring(videoUrl.length, videoUrl.length - 15);
                  fetch("https://www.fembed.com/api/source/" + slicedStr, {
                        method: "POST",
                  })
                        .then((response) => response.json())
                        .then((results) => {
                              const dt = results.data;
                              const datas = Object.keys(dt).map(key => ({
                                    id: key,
                                    ...dt[key]
                              }));
                              setData(datas);
                              if (start) {
                                    show();
                              }


                        })
                        .catch((err) => {
                              console.warn(err);
                        }).finally((e) => {
                              setVisible(false);
                              if (Platform.OS === 'ios') {

                                    initial();
                              }
                        });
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

      function changeUrl(url) {
            const URL = url.toString();
            if (URL.includes("ok.ru")) {
                  let okru = url.replace('video', 'videoembed');
                  navigation.navigate('Player', {
                        url: okru,
                  });
            } else {
                  setVisible(true);
                  setVideoUrl(url);
                  setData([]);
                  setIsLoad(!isLoad);
                  setStart(true);
            }
      }
      function show() {
            if (!isOkru) {
                  setIsVisible(true);
            } else {
                  navigation.navigate('Player', {
                        url: videoUrl,
                  });
                  setIsVisible(false);
            }
      }
      function onNavigate(itemdata) {
            if (!isOkru) {
                  navigation.navigate('Player', {
                        url: itemdata.item.file,
                  });
                  setIsVisible(false);
            }
      }
      function changeName(name) {
            let nm = '';
            if (name.includes('episode')) {
                  nm = name.replace('episode', 'خەلەکا');
                  // console.warn(nm);
            }
            else if (name.includes('Part')) {
                  nm = name.replace('Part', 'پارت');
            }
            if (name.includes('Server')) {
                  nm = name.replace('Server ', 'سێرڤەر');
            }
            return nm;
      }
      return (
            <View
                  style={styles.colum}>
                  <ScrollView
                  >
                        <Spinner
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

                        <View style={styles.row}>
                              <Image style={styles.secondImg} source={{ uri: route.params.img2 }} />
                              <View style={styles.colum2}>
                                    <Text allowFontScaling={false} numberOfLines={1} style={styles.title}>{route.params.title}</Text>
                                    <Text allowFontScaling={false} style={styles.title}>{route.params.lable}</Text>
                                    <Text allowFontScaling={false} style={[styles.title, { color: "red" }]}>{route.params.year}</Text>
                              </View>
                        </View>

                        <View style={styles.centerItem}>
                              <TouchableOpacity onPress={() => changeUrl(mainUrl)} style={styles.btnWatch}>
                                    <MaterialCommunityIcons name="play-outline" size={20} color='white' />
                                    <Text style={styles.btnText}>تەماشەکرن</Text>
                              </TouchableOpacity>
                        </View>
                        <View style={{
                              justifyContent: 'center',
                              marginTop: 20,
                              alignItems: 'center',

                        }}>

                              {Platform.OS === 'ios' ?


                                    <AdMobBanner
                                          bannerSize="banner"
                                          adUnitID="ca-app-pub-5436501513297629/3414387434" // Test ID, Replace with your-admob-unit-id
                                          servePersonalizedAds // true or f
                                    />

                                    : null}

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
                                                keyExtractor={data.id}
                                                renderItem={(itemdata) => (
                                                      <QualityItem onPress={() => onNavigate(itemdata)} text={itemdata.item.label} />
                                                )} />
                                    </View>
                              </View>
                        </Modal>
                        {isSeries ? <Title name={'movie'} text={changeTxt(route.params.Txt)} /> : null}
                        {isSeries ? <FlatList
                              data={seriesData}
                              horizontal={true}
                              contentContainerStyle={{
                                    marginTop: 10
                              }}
                              initialNumToRender={2}
                              keyExtractor={(item, index) => index.toString()}
                              renderItem={(itemData) => (
                                    <SeriesItem
                                          onPress={() => changeUrl(itemData.item.URl)}
                                          imgUrl={route.params.imgUrl}
                                          title={changeName(itemData.item.Name)}
                                    />
                              )}
                        /> : null}
                  </ScrollView>
                  <StatusBar style="inverted" animated hideTransitionAnimation="" />
            </View>
      )
}