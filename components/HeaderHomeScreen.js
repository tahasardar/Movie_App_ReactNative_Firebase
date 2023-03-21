import { View, Text,Linking } from 'react-native'
import React, { useContext } from 'react'
import { Image } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { Feather, MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons'
import Fonts from '../Style/KurdishFont'
import { AddListConText } from '../store/addList-context'
import { AddListHandler } from './Functions'

export default function HeaderHomeScreen({ uri, onPress, title, id }) {
    const favorite = useContext(AddListConText);
    const isInList = favorite.isInList(id);
    return (
        <View
            className='mb-5'>
            <View>
                <Image className="relative min-w-full h-[550px]"
                    resizeMode='cover'
                    source={{ uri: uri }} />
                <View className='absolute bottom-5 left-5 flex-row items-center space-x-3'>
                    <Text
                        numberOfLines={1}
                        className='text-white text-lg drop-shadow-lg capitalize'
                    >{title}</Text>
                </View>
                <TouchableOpacity
                onPress={() => AddListHandler(id, isInList, favorite.addTolist, favorite.removeFromList)}
                className='absolute bg-white flex items-center border p-2  justify-center rounded-full border-red-300 bottom-5 right-5'>
                    <MaterialCommunityIcons
                        name={isInList ? 'heart' : 'heart-outline'} size={30} color='red' />
                </TouchableOpacity>
                <TouchableOpacity
                    onPress={() => Linking.openURL('https://instagram.com/taha._.sardar')}
                    className={'absolute top-10 right-5 flex-row items-center space-x-3'}
                >
                    <View className='rounded-full bg-sky-500 px-2 py-1 '>
                        <Text style={{ fontFamily: 'rabar' }} className="text-white drop-shadow-2xl shadow-md ">طە سردار</Text>
                    </View>
                    <Image className='w-10 h-10 z-50 rounded-full' source={{ uri: "https://i.ibb.co/HnX0L6D/taha.jpg" }} />
                </TouchableOpacity>

            </View>

            <TouchableOpacity
                onPress={onPress}
                className="bg-red-600 px-2 py-3 items-center justify-center rounded-b-3xl"
            >
                <View
                    className='flex-row items-center space-x-2'>
                    <MaterialCommunityIcons name='play-outline' size={20} color='white' />
                    <Text
                        className='text-white text-base'
                        style={Fonts.font}
                    >تەماشەکرن</Text>

                </View>
            </TouchableOpacity>
        </View>
    )
}