import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect, useContext } from 'react'
import { FlatList, RefreshControl, SafeAreaView, Text } from 'react-native'
import { View } from 'react-native'
import { changeLable, NavigateToMovie } from '../components/Functions';
import SearchItem from '../components/SearchItem';
import { firebase } from '../Firebase';
import { AddListConText } from '../store/addList-context';
export default function ListedItemScreen() {
    //useStates
    const navigation = useNavigation();
    const [Data, setData] = useState([])
    const [referesh, setreferesh] = useState(true)
    const ListCtx = useContext(AddListConText);
    useEffect(() => {
        setreferesh(true)
    }, [ListCtx.addTolist, ListCtx.removeFromList])
    //function
    useEffect(() => {
        firebase.database().ref('movies').once('value').then((snapshot) => {
            const item = snapshot.val();
            const datas = []
            for (const i in item) {
                const newData = {
                    id: i,
                    ...item[i],
                }


                if (ListCtx.isInList(newData.id)) {
                    datas.push(newData);
                }
            }
            setData(datas)

        }).finally((e) => {

            setreferesh(false)
            firebase.database().ref('movies').off();
        })

    }, [referesh]);
    return (
        <SafeAreaView className={`bg-[#212121] flex-1`}>
            {ListCtx.ids.length > 0 ?
                <FlatList
                    className={`mt-10`}
                    refreshControl={<RefreshControl
                        onRefresh={() => setreferesh(true)}
                        refreshing={referesh} />}
                    data={Data}
                    renderItem={(itemData) => (
                        <SearchItem
                            id={itemData.item.id}
                            onPress={() => NavigateToMovie(itemData.item, navigation)}
                            imgUrl={itemData.item.FilmImg} title={itemData.item.FilmName} label={changeLable(itemData.item.Lable)} key={itemData.item.id} year={itemData.item.Year} />

                    )}
                /> : <View className='flex-1  justify-center space-y-10 items-center'>
                    <Feather name='heart' color={'red'} size={50} />
                    <Text style={{ fontFamily: 'rabar' }} className="text-white text-2xl">هەتا نوکە تە چ سەیڤ نینن!</Text></View>
            }
        </SafeAreaView>

    )
}
