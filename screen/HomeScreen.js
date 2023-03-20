import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
      RefreshControl,
} from 'react-native';
import { ScrollView } from 'react-native';
import MyFlayList from '../components/MyFlatList';
import { DataFilters, fetchData, NavigateToMovie } from '../components/Functions';
import HeaderHomeScreen from '../components/HeaderHomeScreen';
export default function HomeScreen({ navigation }) {
      //hooks
      const [data, setData] = useState([])
      const [isRefresh, setIsRefresh] = useState(true);
      const [firstData, setFirstData] = useState([]);
      fetchData(isRefresh, setData, setFirstData, setIsRefresh);
      return (
            <ScrollView
                  refreshControl={<RefreshControl onRefresh={() => setIsRefresh(true)} refreshing={isRefresh} />}
                  needsOffscreenAlphaCompositing
                  className={'bg-[#212121] flex-1 relative'}>
                  <HeaderHomeScreen id={firstData.id} title={firstData.FilmName} uri={firstData.FilmImg} onPress={() => NavigateToMovie(firstData, navigation)} />
                  <MyFlayList key={'1'} navigation={navigation} datas={DataFilters(data, 'Action')} texts={'ئەکشن'} />
                  <MyFlayList key={'2'} navigation={navigation} datas={DataFilters(data, 'Hollywood')} texts={'هولیود'} />
                  <MyFlayList key={'3'} navigation={navigation} datas={DataFilters(data, 'Bollywood')} texts={'بولیود'} />
                  <MyFlayList key={'4'} navigation={navigation} datas={DataFilters(data, 'Tv-show')} texts={'زنجیرە'} />
                  <MyFlayList key={'5'} navigation={navigation} datas={DataFilters(data, 'Horror')} texts={'ترسناک'} />
                  <MyFlayList key={'6'} navigation={navigation} datas={DataFilters(data, 'Cartoon')} texts={'کارتوون'} />
                  <MyFlayList key={'7'} navigation={navigation} datas={DataFilters(data, 'Romance')} texts={'رومانسی'} />
                  <MyFlayList key={'8'} navigation={navigation} datas={DataFilters(data, 'Turkish')} texts={'تورکی'} />
                  <MyFlayList key={'9'} navigation={navigation} datas={DataFilters(data, 'Comedy')} texts={'کومێدی'} />
                  <StatusBar style="inverted" />
            </ScrollView>
      );
}