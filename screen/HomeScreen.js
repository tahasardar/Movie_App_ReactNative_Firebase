import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import {
      FlatList,
      Text,
      TouchableOpacity,
      View,
      Image,
      RefreshControl,
      PixelRatio
} from 'react-native';
import { firebase } from '../Firebase';
import MovieItem from '../components/MovieItem';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import homeStyle from '../Style/HomeStyle';
import * as Net from 'expo-network';
import { Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import isNetConnect from '../components/isNet';
import { Alert } from 'react-native';
import { Linking } from 'react-native';
// import AdMobBanner from 'react-native-admob/RNAdMobBanner';
export default function HomeScreen() {
      //hooks
      const navigation = useNavigation();
      const window = PixelRatio.get();
      const columns = Math.round(window);
      const [data, setData] = useState([])
      const [visible, setVisible] = useState(false)
      const [isRefresh, setIsRefresh] = useState(true);
      const [firstData, setFirstData] = useState([]);

      function changeType(item) {
            switch (item.type) {
                  case 'TS-sorani':
                        item.type = 'ژێرنڤیس سۆرانی'
                        break;
                  case 'Badini':
                        item.type = 'بادینی';
                        break;
                  case 'Sorani':
                        item.type = 'سۆرانی';
                        break;
                  case 'TS-badini':
                        item.type = 'ژێرنڤیس بادینی';
                        break;
                  case 'Normal':
                        item.type = 'ئوریجنال';
                        break;

            }

            return item.type;
      }

      function fetchss() {
            Linking.openURL('https://instagram.com/taha._.sardar')
            

      }

      function NavigateToMovie(itemData) {
            navigation.navigate('Movie', {
                  index: itemData.index,
                  id: itemData.id,
                  title: itemData.FilmName,
                  url: itemData.VideoUrl,
                  imgUrl: itemData.Img,
                  type: itemData.type,
                  img2: itemData.FilmImg,
                  year: itemData.Year,
                  lable: itemData.Lable,
                  desc: itemData.desc,
                  isSeries: itemData.IsSeries,
                  series: itemData.series,
                  Txt: itemData.txt,
            });
      }
      const formatData = (data, numColumns) => {
            const numberOfFullRows = Math.floor(data.length / numColumns);
            let numberOfElementsLastRow = data.length - numberOfFullRows * numColumns;
            while (
                  numberOfElementsLastRow !== numColumns &&
                  numberOfElementsLastRow !== 0
            ) {
                  data.push({ key: `blank-${numberOfElementsLastRow}`, empty: true });
                  numberOfElementsLastRow++;
            }
            return data;
      };
      useEffect(() => {
            if (isNetConnect()) {
                  setVisible(false);
                  firebase.database().ref('movies').limitToFirst(30).once('value').then((snapshot) => {
                        const item = snapshot.val();
                        const datas = Object.keys(item).map((key, index) => ({
                              id: key,
                              index: "-" + index.toString(),
                              ...item[key]
                        }));

                        if (isRefresh) {
                              const random = Math.floor(Math.random() * (datas.length - 0) + 0);
                              setData(datas);
                              setFirstData(datas[random]);
                        }

                  }).finally((e) => {
                        setIsRefresh(false);
                        firebase.database().ref('movies').off();

                  }).catch((e) => {
                        Alert.alert("Error", e, [{ 'text': "ok" }, { "text": "cancel" }])
                  });
            } else {
                  setIsRefresh(false);
                  setVisible(true);

            }
      }, [isRefresh]);

      function onRefresh() {

            setIsRefresh(true);

      }

      //Navigation Route
      function onNavigate() {
            NavigateToMovie(firstData);
      }
      //render Items
      const renderItem = ({ item }) => {
            if (item.empty === true) {
                  return null;
            } else {
                  return (
                        <MovieItem
                              onPress={() => NavigateToMovie(item)}
                              imgUrl={item.FilmImg}
                              title={item.FilmName}
                              year={item.Year}
                              type={changeType(item)}
                        />
                  )
            }
      }
      //body
      return (
            <View style={homeStyle.Container}>
                  <FlatList
                        contentContainerStyle={homeStyle.FlatList}
                        ListHeaderComponent={() => (
                              <View
                                    style={{ marginBottom: 10 }}>
                                    <View>

                                          <Image className="relative" style={homeStyle.Fimage}
                                                resizeMode='cover'
                                                source={{ uri: firstData.FilmImg }} />

                                          <TouchableOpacity
                                                onPress={fetchss}
                                                className={'absolute top-10 right-5 flex-row items-center space-x-3'}
                                          >
                                                <Text style={{ fontFamily: 'rabar' }} className="text-white drop-shadow-2xl shadow-md bg-red-500 px-2 py-1 rounded-full">طە سردار</Text>
                                                <Image className='w-10 h-10 z-50 rounded-full' source={{ uri: "https://i.ibb.co/HnX0L6D/taha.jpg" }} />
                                          </TouchableOpacity>
                                          <View style={homeStyle.Fview}>

                                                <Text
                                                      allowFontScaling={false}
                                                      numberOfLines={1}
                                                      style={homeStyle.FVtext}
                                                >{firstData.FilmName}</Text>
                                          </View>
                                    </View>

                                    <TouchableOpacity
                                          onPress={onNavigate}
                                          style={homeStyle.FtouchOpacity}
                                    >
                                          <View
                                                style={homeStyle.FtouchOpacity_text}>
                                                <MaterialCommunityIcons name='play-outline' size={20} color='white' />
                                                <Text
                                                      allowFontScaling={false}
                                                      style={homeStyle.FtouchOpacity_text2}
                                                >تەماشەکرن</Text>

                                          </View>
                                    </TouchableOpacity>

                                    <View style={{
                                          justifyContent: 'center',
                                          marginTop: 20,
                                          alignItems: 'center',

                                    }}>

                                    </View>
                              </View>

                        )}
                        refreshControl={
                              <RefreshControl
                                    refreshing={isRefresh}
                                    onRefresh={onRefresh}
                                    tintColor={'white'}
                              />
                        }
                        initialNumToRender={10}
                        data={formatData(data, columns)}
                        numColumns={columns}
                        keyExtractor={(item, index) => index.toString()}
                        renderItem={renderItem} />
                  <Snackbar visible={visible} >
                        <View style={{ flexDirection: 'row-reverse', alignItems: 'center', justifyContent: 'space-between' }}>
                              <Text style={{ color: 'white', fontFamily: 'rabar' }}>
                                    هێلا ئنترنێتێ نینە
                              </Text>
                              <MaterialCommunityIcons name='wifi-cancel' size={20} color={'red'} />
                        </View>
                  </Snackbar>
                  <StatusBar style="inverted" animated hideTransitionAnimation="" />
            </View>
      );
}

