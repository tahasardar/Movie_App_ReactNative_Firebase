import { View } from 'react-native'
import {
      TouchableOpacity,
      Text,
} from 'react-native'
import Fonts from '../Style/KurdishFont'
export default function QualityItem({ onPress, text ,onLongPress}) {
      return (
            <TouchableOpacity onLongPress={onLongPress} onPress={onPress} className='m-1.5' >
                  <View className='rounded-xl bg-[#212121] p-2.5 items-center'>
                        <Text className='text-white text-center text-base' style={Fonts.font}>{text}</Text>
                  </View>
            </TouchableOpacity>
      )
}