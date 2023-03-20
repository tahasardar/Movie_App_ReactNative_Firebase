import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useContext } from 'react';
import { View, Image, Text, Dimensions } from 'react-native';
import { TouchableOpacity, PixelRatio } from 'react-native';
import { AddListConText } from '../store/addList-context';
import Fonts from '../Style/KurdishFont';
import { AddListHandler } from './Functions';
export default function SearchItem({ id,onPress, imgUrl, title, year, label }) {
      const context = useContext(AddListConText)    
      const isIn = context.isInList(id);  
      return (
            <TouchableOpacity onPress={onPress}
                  className='mx-3 bg-[#121212] my-1 justify-center rounded-xl p-2'
            >
                  <View className='flex-row'>
                        <Image resizeMode='cover' className={`w-28 rounded-xl h-40`} source={{ uri: imgUrl }} />
                        <View className='w-[63%] mx-5 mt-3 space-y-2 items-start '>
                              <Text numberOfLines={1} style={Fonts.font} className={`text-white text-sm truncate capitalize`}>{title}</Text>


                              <View className='flex-row items-center justify-around' >
                                    <MaterialCommunityIcons name='label' size={20} color={'red'} />
                                    <Text style={Fonts.font} className='text-white my-3 text-[13px]  mx-2' >{label}</Text>


                              </View>
                              <Text className='my-3 text-sm text-red-600' style={Fonts.font}>{year}</Text>
                        </View>
                        <TouchableOpacity
                        onPress={()=>AddListHandler(id,isIn,context.addTolist,context.removeFromList)}
                        className='absolute bottom-2 right-2'>
                              <MaterialCommunityIcons name={isIn?'heart':'heart-outline'} size={30} color='red' />
                        </TouchableOpacity>
                  </View>
            </TouchableOpacity>
      );
} 