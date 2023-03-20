import { View, Image, Text } from 'react-native';
import { TouchableOpacity } from 'react-native';
import styles from '../Style/MovieItemStyle';
import Fonts from '../Style/KurdishFont';
export default function MovieItem({ onPress, imgUrl, title, type, year }) {
      return (
            <TouchableOpacity onPress={onPress} style={styles.MovieContainer}>
                  <View className={`mx-1`}>
                        <Image className={`w-full h-40 rounded-xl drop-shadow-lg`} resizeMode='cover' source={{ uri: imgUrl }} />
                        <View className='w-28'>
                              <Text numberOfLines={1} className={`truncate text-white mt-2 text-[12px] capitalize`} style={Fonts.font}>{title}</Text>
                              <View className='flex-row mt-1 justify-between items-center'>
                                    <Text className='text-[12px] text-white' style={Fonts.font}>{year}</Text>
                                    <Text className='text-[#ff0000] drop-shadow-lg text-[9px]' style={Fonts.font}>{type}</Text>
                              </View>
                        </View>
                  </View>
            </TouchableOpacity>
      );
} 