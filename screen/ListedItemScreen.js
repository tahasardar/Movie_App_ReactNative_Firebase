import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React, { useState, useEffect, useContext } from 'react'
import { FlatList, RefreshControl, SafeAreaView, Text } from 'react-native'
import { View } from 'react-native'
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
    }, [ListCtx.addTolist,ListCtx.removeFromList])
    //function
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
    useEffect(() => {
        firebase.database().ref('movies').once('value').then((snapshot) => {
            const item = snapshot.val();
            const datas = []
            let index = 0;
            for (const i in item) {
                const newData = {
                    index: "-" + index,
                    id: i,
                    ...item[i],
                }
                // console.log(index);
                if (ListCtx.isInList("-" + index)) {
                    datas.push(newData);
                }
                index++;
            }
            // datas.sort((a, b) => parseInt(a.index));
            setData(datas)
            // console.log(Data);
            // const datas = Object.keys(item).map((key, index) => (
            //     {

            //         id: key,
            //         index: "-" + index.toString(),
            //         ...item[key]
            //     }
            // ));
            // console.log(Data);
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
                            onPress={() => NavigateToMovie(itemData.item)}
                            imgUrl={itemData.item.FilmImg} title={itemData.item.FilmName} label={changeLable(itemData.item.Lable)} key={itemData.item.id} year={itemData.item.Year} />

                    )}
                /> : <View className='flex-1  justify-center space-y-10 items-center'>
                    <Feather name='heart' color={'red'} size={50} />
                    <Text style={{ fontFamily: 'rabar' }} className="text-white text-2xl">هەتا نوکە تە چ سەیڤ نینن!</Text></View>
            }
        </SafeAreaView>

    )
}
