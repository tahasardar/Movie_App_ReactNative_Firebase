import { AntDesign, MaterialIcons } from '@expo/vector-icons';
import { View, Image, Text, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native';
import Fonts from '../Style/KurdishFont';
export default function SeriesItem({ onPress, imgUrl, title }) {
      const height = (Dimensions.get('window').width);
      // alert(height)
      return (
            <TouchableOpacity onPress={onPress} className='  mx-3 '>
                  <View className={`mb-5 space-y-2`}>
                        <View className="relative">
                              <Image className={` w-48 rounded-lg h-32`} resizeMode='cover' source={{ uri: imgUrl }} />
                              <View className={`absolute inset-0 flex items-center justify-center`} >
                                    <AntDesign  name='playcircleo' size={30} color={'white'} />
                              </View>

                        </View>


                        <Text className={`text-white`} style={Fonts.font} numberOfLines={1}>{title}</Text>
                  </View>
            </TouchableOpacity>
      );
} 