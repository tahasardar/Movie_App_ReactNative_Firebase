import { View, Text } from 'react-native'
import React from 'react'
import { TouchableOpacity } from 'react-native'
import { Modal } from 'react-native'
import { AntDesign, Feather } from '@expo/vector-icons'

export default function NoWifiModal({onPress,isvisible}) {
    return (
        <Modal
            visible={isvisible}
            transparent
        >
            <View className='flex-1 relative items-center justify-center  space-y-10 bg-[#121212] mx-12 my-64 drop-shadow-xl rounded-2xl shadow outline-offset-8'>
                <TouchableOpacity onPress={onPress} className='absolute top-5 right-5'>
                    <AntDesign name='closecircleo' size={25} color='red' />
                </TouchableOpacity>
                <Feather name='wifi-off' size={100} color='red' />
                <Text className={`text-white text-lg`} style={Fonts.font}>هێلا ئەنترنێتێ نینە!</Text>
            </View>
        </Modal>

    )
}