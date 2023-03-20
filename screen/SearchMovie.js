import {
      Keyboard,
      SafeAreaView,
      TouchableOpacity,
      RefreshControl,
      Modal,
      View,
      Text,
} from "react-native"
import { Searchbar } from "react-native-paper";
import { useEffect, useState } from "react";
import { FlatList } from "react-native-gesture-handler";
import { firebase } from '../Firebase';
import Fonts from "../Style/KurdishFont";
import SearchItem from "../components/SearchItem";
import QualityItem from "../components/QualityItem";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { langauge, labels, searchFilterByLable, searchFilterByLanguage, NavigateToMovie, changeLable, searchFilterFunction } from "../components/Functions";
export default function SearchMovie({ navigation }) {


      const [filteredDataSource, setFilteredDataSource] = useState([]);
      const [masterDataSource, setMasterDataSource] = useState([]);
      const [isRefresh, setIsRefresh] = useState(true)
      const [search, setSearch] = useState('');
      const [lan, setLan] = useState(false);
      const [isVisible, setIsVisible] = useState(false);


      useEffect(() => {
            firebase.database().ref('movies').once('value').then((snapshot) => {
                  const item = snapshot.val();
                  const datas = Object.keys(item).map((key) => ({
                        id: key,
                        ...item[key]
                  }));
                  setFilteredDataSource(datas);
                  setMasterDataSource(datas);
            }).finally(() => {
                  setIsRefresh(false);
                  setSearch('');
                  firebase.database().ref('movies').off();
            }).catch((e) => alert(e));

      }, [isRefresh]);



      return (
            <View className='flex-1 bg-[#212121]'>
                  <SafeAreaView className='items-center justify-center mt-[50px] flex-row-reverse'>
                        <View className='flex-row'>

                              <TouchableOpacity
                                    onPress={() => setIsVisible(true)}
                                    className='p-2'>
                                    <MaterialCommunityIcons name="filter-menu-outline" size={25} color={'red'} />
                              </TouchableOpacity>
                              <TouchableOpacity
                                    onPress={() => setLan(true)}
                                    className='p-2'>
                                    <MaterialCommunityIcons name="translate" size={25} color={'red'} />
                              </TouchableOpacity>
                        </View>
                        <Searchbar
                              className='rounded-2xl mx-2 min-w-[73%] bg-[#121212]'
                              value={search}
                              onSubmitEditing={() => Keyboard.dismiss()}
                              inputStyle={{ color: "white", fontSize: 13, fontFamily: "rabar" }}
                              textContentType={"name"}
                              selectionColor={"white"}
                              iconColor={"white"}
                              placeholderTextColor={"white"}
                              onChangeText={(t) => {
                                    searchFilterFunction(t, masterDataSource, setFilteredDataSource, setSearch)
                                    setSearch(t);
                              }}
                              placeholder="فلم یان زنجیرە..."
                        />
                  </SafeAreaView>
                  <Modal visible={isVisible}
                        transparent
                        animationType="slide"
                        onRequestClose={() => setIsVisible(false)}
                  >
                        <View className='flex-1 justify-center'>
                              <View className='bg-[#121212] mx-2 p-2 rounded-xl my-[100px]' >
                                    <FlatList
                                          ListHeaderComponent={() => (
                                                <View>
                                                      <TouchableOpacity
                                                            style={{ padding: 5 }}
                                                            onPress={() => setIsVisible(false)}
                                                      >
                                                            <MaterialCommunityIcons name="close-outline" size={20} color={'red'} />

                                                      </TouchableOpacity>
                                                      <View
                                                            className='bg-red-600 mx-2 p-0.5 rounded-xl justify-center 
                                                            mb-1
                                                            items-center'>
                                                            <Text className='text-white p-2 ' style={Fonts.font}>کیش جور؟</Text>
                                                      </View>
                                                </View>
                                          )}
                                          data={labels}
                                          keyExtractor={(item, index) => index.toString()}
                                          renderItem={(itemdata) => (
                                                <QualityItem onPress={() => searchFilterByLable(itemdata.item.value, setFilteredDataSource, setIsVisible, masterDataSource)} text={itemdata.item.name} />
                                          )} />
                              </View>
                        </View>
                  </Modal>
                  <Modal visible={lan}
                        transparent
                        animationType="slide"
                        onRequestClose={() => setLan(false)}
                  >
                        <View className='flex-1 justify-center'>
                              <View className='bg-[#121212] mx-2 p-2 rounded-xl my-[100px]'>
                                    <FlatList
                                          ListHeaderComponent={() => (
                                                <View>
                                                      <TouchableOpacity
                                                            style={{ padding: 5 }}
                                                            onPress={() => setLan(false)}
                                                      >
                                                            <MaterialCommunityIcons name="close-outline" size={20} color={'red'} />

                                                      </TouchableOpacity>
                                                      <View className='bg-red-600 mx-2 mb-1 p-0.5 rounded-xl justify-center items-center'
                                                      >

                                                            <Text className='text-white p-2 ' style={Fonts.font
                                                            }>کیش زمان؟</Text>
                                                      </View>
                                                </View>
                                          )}
                                          data={langauge}
                                          keyExtractor={(item, index) => index.toString()}
                                          renderItem={(itemdata) => (
                                                <QualityItem onPress={() => searchFilterByLanguage(itemdata.item.value, setFilteredDataSource, setLan, masterDataSource)} text={itemdata.item.name} />
                                          )} />
                              </View>
                        </View>
                  </Modal>
                  <FlatList
                        className="mt-3"
                        keyExtractor={(item, index) => item.id.toString()}
                        data={filteredDataSource}
                        initialNumToRender={10}
                        windowSize={5}
                        refreshControl={<RefreshControl refreshing={isRefresh}
                              tintColor={'white'}
                              onRefresh={() => setIsRefresh(true)}
                        />}
                        renderItem={(itemData) => (
                              <SearchItem id={itemData.item.id} onPress={() => NavigateToMovie(itemData.item, navigation)} label={changeLable(itemData.item.Lable)} year={itemData.item.Year} title={itemData.item.FilmName} imgUrl={itemData.item.FilmImg} />
                        )} />
            </View>
      )
}