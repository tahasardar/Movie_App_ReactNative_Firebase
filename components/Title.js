import Fonts from "../Style/KurdishFont"
import { View, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
export default function Title({ text, name }) {
      return (
            <View
                  className='flex-row items-center justify-center'
            >
                  <View
                        className='border-red-500 border w-1/3'
                  ></View>
                  <View className='flex-row items-center mx-2'>
                        <MaterialCommunityIcons name={name} size={20} color='red' />
                        <Text style={Fonts.font} className='text-white text-sm mx-2'>{text}</Text>
                  </View>
                  <View
                        className='border-red-500 border w-1/3'
                  ></View>

            </View>
      )
}