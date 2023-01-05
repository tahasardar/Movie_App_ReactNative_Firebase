import { Keyboard, SafeAreaView, TouchableOpacity, Dimensions, PixelRatio, RefreshControl, Modal, View, Text } from "react-native"
import { Searchbar } from "react-native-paper";
import { useEffect, useState } from "react";
import { FlatList } from "react-native-gesture-handler";
import { firebase } from '../Firebase';
import modalStyle from "../Style/ModalStyle";
import styles from "../Style/MovieScreenStyle";
import SearchItem from "../Component/SearchItem";
import QualityItem from "../Component/QualityItem";
import {
      AdMobBanner,
      AdMobInterstitial,
} from 'expo-ads-admob';
import { MaterialCommunityIcons } from "@expo/vector-icons";
export default function SearchMovie({ navigation }) {
      const initial = async () => {
            await AdMobInterstitial.setAdUnitID('ca-app-pub-5436501513297629/3395325697'); // Test ID, Replace with your-admob-unit-id
            try {
                  await AdMobInterstitial.requestAdAsync({ servePersonalizedAds: true });
                  await AdMobInterstitial.showAdAsync();
            } catch (e) {

            }

      }
      const window = PixelRatio.get();
      const screenWidth = Dimensions.get('window').width;
      const row = Math.round(window);
      const [filteredDataSource, setFilteredDataSource] = useState([]);
      const [masterDataSource, setMasterDataSource] = useState([]);
      const [isRefresh, setIsRefresh] = useState(true)
      const [search, setSearch] = useState('');
      const [load, setLoad] = useState(true);
      const [isVisible, setIsVisible] = useState(false);
      const [lan, setLan] = useState(false);
      const langauge = [
            {
                  name: "هەمی",
                  value: "",
            },
            {
                  name: "بادینی",
                  value: "Badini",
            },
            {
                  name: "ژێرنڤیس بادینی",
                  value: "TS-badini",
            },
            {
                  name: "سۆرانی",
                  value: "Sorani",
            },
            {
                  name: "ژێرنڤیس سۆرانی",
                  value: "TS-sorani",
            },
      ]
      const labels = [
            {
                  name: "هەمی",
                  value: "",

            },
            {
                  name: "زنجیرە",
                  value: "TV-show",
            },
            {
                  name: "ئەکشن",
                  value: "Action",
            },
            {
                  name: "رومانسی",
                  value: "Romance",
            },
            {
                  name: "کومێدی",
                  value: "Comedy",
            },
            {
                  name: "كارتوون",
                  value: "Cartoon",
            },
            {
                  name: "ترسناک",
                  value: "Horror",
            },
            {
                  name: "تورکی",
                  value: "Turkish",
            },
            {
                  name: "هولیود",
                  value: "Hollywood",
            },
            {
                  name: "بولیود",
                  value: "Bollywood",
            },
      ]
     
      useEffect(() => {
            firebase.database().ref('movies').once('value').then((snapshot) => {
                  const item = snapshot.val();
                  const datas = Object.keys(item).map(key => ({
                        id: key,
                        ...item[key]
                  }));
                  setFilteredDataSource(datas);
                  setMasterDataSource(datas);
            }).finally((finsih) => {
                  setIsRefresh(false);
                  setSearch('');

            })

      }, [load]);
      useEffect(() => {
            initial();
      },[]);
      function onRefresh() {
            setIsRefresh(true);
            setLoad(!load);
      }
      const searchFilterByLable = (text) => {
            // Check i searched text is not blank
            if (text) {
                  const newData = masterDataSource.filter(function (item) {
                        const itemData = item.Lable
                              ? item.Lable.toUpperCase()
                              : "".toUpperCase();
                        const textData = text.toUpperCase();

                        return itemData.indexOf(textData) > -1;
                  });
                  setFilteredDataSource(newData);
                  setIsVisible(false);
            } else {
                  setFilteredDataSource(masterDataSource);
                  setIsVisible(false);
            }
      };
      const searchFilterByLanguage = (text) => {
            // Check i searched text is not blank
            if (text) {
                  const newData = masterDataSource.filter(function (item) {
                        const itemData = item.type
                              ? item.type.toUpperCase()
                              : "".toUpperCase();
                        const textData = text.toUpperCase();

                        return itemData.indexOf(textData) > -1;
                  });
                  setFilteredDataSource(newData);
                  setLan(false);
            } else {
                  setFilteredDataSource(masterDataSource);
                  setLan(false);
            }
      };
      const searchFilterFunction = (text) => {
            // Check i searched text is not blank
            if (text) {
                  const newData = masterDataSource.filter(function (item) {
                        const itemData = item.FilmName
                              ? item.FilmName.toUpperCase()
                              : "".toUpperCase();
                        const textData = text.toUpperCase();

                        return itemData.indexOf(textData) > -1;
                  });
                  setFilteredDataSource(newData);
            } else {
                  setSearch('');
                  setFilteredDataSource(masterDataSource);
            }
      };

      function changeType(type) {
            switch (type) {
                  case 'TS-sorani':
                        type = 'ژێرنڤیس سۆرانی';
                        break;
                  case 'Badini':
                        type = 'بادینی'
                        break;
                  case 'Sorani':
                        type = 'سۆرانی'
                        break;
                  case 'TS-badini':
                        type = 'ژێرنڤیس بادینی'
                        break;
                  case 'Normal':
                        type = 'ئوریجنال'
                        break;

            }

            return type;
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

      function onNavigation(itemData) {
            navigation.navigate("Movie", {
                  title: itemData.item.FilmName,
                  url: itemData.item.VideoUrl,
                  imgUrl: itemData.item.Img,
                  type: itemData.item.type,
                  img2: itemData.item.FilmImg,
                  year: itemData.item.Year,
                  lable: itemData.item.Lable,
                  desc: itemData.item.desc,
                  isSeries: itemData.item.IsSeries,
                  series: itemData.item.series,
                  Txt: itemData.item.txt,
            })
      }

      return (
            <View style={{
                  flex: 1,
                  backgroundColor: '#212121',
            }}>



                  <SafeAreaView style={{
                        maxWidth: '100%',
                        flexDirection: 'row-reverse',
                        alignItems: 'center',
                        justifyContent: "center",
                        marginTop: 50,
                  }}>
                        <View style={{
                              flexDirection: 'row'
                        }}>

                              <TouchableOpacity
                                    onPress={() => setIsVisible(!isVisible)}
                                    style={{
                                          padding: 10,
                                    }}>
                                    <MaterialCommunityIcons name="filter-menu-outline" size={screenWidth * 0.065} color={'red'} />
                              </TouchableOpacity>
                              <TouchableOpacity
                                    onPress={() => setLan(!lan)}
                                    style={{
                                          padding: 10,
                                    }}>
                                    <MaterialCommunityIcons name="translate" size={screenWidth * 0.065} color={'red'} />
                              </TouchableOpacity>
                        </View>
                        <Searchbar
                              style={{
                                    width: row < 3 ? screenWidth * 0.66 : screenWidth * 0.72,
                                    backgroundColor: "#121212",
                                    borderRadius: 10,
                                    marginHorizontal: 10,

                              }}
                              value={search}
                              allowFontScaling={false}
                              onSubmitEditing={() => Keyboard.dismiss()}
                              inputStyle={{ color: "white", fontSize: 13, fontFamily: "rabar" }}
                              textContentType={"name"}
                              selectionColor={"white"}
                              iconColor={"white"}
                              placeholderTextColor={"white"}
                              onChangeText={(t) => {
                                    searchFilterFunction(t);
                                    setSearch(t);

                              }}
                              placeholder="فلم یان زنجیرە..."
                        />
                  </SafeAreaView>
                  <View style={{
                        justifyContent: 'center',
                        marginTop: 20,
                        alignItems: 'center',

                  }}>

                        <AdMobBanner
                              bannerSize="banner"
                              adUnitID="ca-app-pub-5436501513297629/7832677429" // Test ID, Replace with your-admob-unit-id
                              servePersonalizedAds // true or f
                        />
                  </View>
                  <Modal visible={isVisible}
                        transparent
                        animationType="slide"
                        onTouchCancel={true}
                        onPointerCancel={true}
                        onPointerCancelCapture={true}
                        onRequestClose={() => setIsVisible(false)}
                  >
                        <View style={styles.modal}>
                              <View style={modalStyle.view1}>

                                    <FlatList
                                          ListHeaderComponent={() => (
                                                <View>
                                                      <TouchableOpacity
                                                            style={{ padding: 5 }}
                                                            onPress={() => setIsVisible(false)}
                                                      >

                                                            <MaterialCommunityIcons name="close-outline" size={screenWidth * 0.06} color={'red'} />



                                                      </TouchableOpacity>
                                                      <View
                                                            style={{
                                                                  marginTop: 5,
                                                                  backgroundColor: 'red',
                                                                  borderRadius: 10,
                                                                  justifyContent: 'center',
                                                                  alignItems: 'center'
                                                            }}>
                                                            <Text allowFontScaling={false} style={modalStyle.titleText
                                                            }>کیش جور؟</Text>
                                                      </View>
                                                </View>


                                          )}
                                          data={labels}
                                          keyExtractor={(item, index) => index.toString()}
                                          renderItem={(itemdata) => (
                                                <QualityItem onPress={() => searchFilterByLable(itemdata.item.value)} text={itemdata.item.name} />
                                          )} />
                              </View>
                        </View>
                  </Modal>
                  <Modal visible={lan}
                        transparent
                        animationType="slide"
                        onRequestClose={() => setLan(false)}
                  >
                        <View style={styles.modal}>
                              <View style={modalStyle.view1}>

                                    <FlatList
                                          ListHeaderComponent={() => (
                                                <View>
                                                      <TouchableOpacity
                                                            style={{ padding: 5 }}
                                                            onPress={() => setLan(false)}
                                                      >
                                                            <MaterialCommunityIcons name="close-outline" size={screenWidth * 0.06} color={'red'} />



                                                      </TouchableOpacity>
                                                      <View
                                                            style={{
                                                                  backgroundColor: 'red',
                                                                  borderRadius: 10,
                                                                  justifyContent: 'center',
                                                                  alignItems: 'center'
                                                            }}>

                                                            <Text allowFontScaling={false} style={modalStyle.titleText
                                                            }>کیش زمان؟</Text>
                                                      </View>
                                                </View>
                                          )}
                                          data={langauge}
                                          keyExtractor={(item, index) => index.toString()}
                                          renderItem={(itemdata) => (
                                                <QualityItem onPress={() => searchFilterByLanguage(itemdata.item.value)} text={itemdata.item.name} />
                                          )} />
                              </View>
                        </View>
                  </Modal>
                  <FlatList
                        style={{ marginTop: 10 }}
                        keyExtractor={(item, index) => item.id}
                        data={filteredDataSource}
                        refreshControl={<RefreshControl refreshing={isRefresh}
                              tintColor={'white'}

                              onRefresh={onRefresh}
                        />}
                        renderItem={(itemData) => (
                              <SearchItem onPress={() => onNavigation(itemData)} label={changeLable(itemData.item.Lable)} year={itemData.item.Year} title={itemData.item.FilmName} type={changeType(itemData.item.type)} imgUrl={itemData.item.FilmImg} />
                        )} />
            </View>
      )
}