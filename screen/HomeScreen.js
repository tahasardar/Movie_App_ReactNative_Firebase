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
import MovieItem from '../Component/MovieItem';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import homeStyle from '../Style/HomeStyle';
import * as Net from 'expo-network';
import { Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import isNetConnect from '../Component/isNet';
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



      function NavigateToMovie(itemData) {
            navigation.navigate('Movie', {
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
                        const datas = Object.keys(item).map(key => ({
                              id: key,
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
                                    <Image style={homeStyle.Fimage}
                                          resizeMode='cover'
                                          source={{ uri: firstData.FilmImg }} />
                                    <View style={homeStyle.Fview}>
                                          <Text
                                                allowFontScaling={false}
                                                numberOfLines={1}
                                                style={homeStyle.FVtext}
                                          >{firstData.FilmName}</Text>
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

