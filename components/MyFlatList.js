import { View } from 'react-native'
import React from 'react'
import { FlatList } from 'react-native'
import HomeRenderItem from './HomeRenderItem'
import Bar from './Bar'

export default function MyFlayList({ texts, datas, navigation }) {
    return (
        <View>
            <Bar text={texts} />
            <FlatList
                overScrollMode='never'
                fadingEdgeLength={100}
                alwaysBounceVertical={false}
                alwaysBounceHorizontal={false}
                className={`mt-1`}
                initialNumToRender={5}
                windowSize={5}
                data={datas}
                showsHorizontalScrollIndicator={false}
                horizontal
                keyExtractor={(item, index) => item.id.toString()}
                renderItem={(itemData) => <HomeRenderItem navigation={navigation} item={itemData.item} />} />
        </View>
    )
}