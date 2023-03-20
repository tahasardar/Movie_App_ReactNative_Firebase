import { View, Text } from 'react-native'
import React from 'react'
import { MaterialIcons } from '@expo/vector-icons'

export default function Bar({text}) {
    return (
        <View className={`mx-2 `}>
            <View className='space-x-2 rounded-md flex-row p-2 items-center justify-center'>
                <View className='border w-1/3 border-red-500'></View>
                <Text style={Fonts.font} className='text-white'>{text}</Text>
                <MaterialIcons name='label-important' size={25} color='red' />
                <View className='border w-1/3 border-red-500'></View>
            </View>
        </View>
    )
}