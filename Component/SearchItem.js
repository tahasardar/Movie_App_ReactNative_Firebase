import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Image, Text, Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native';
import styles from '../Style/MovieItemStyle';
export default function SearchItem(props) {
      return (
            <TouchableOpacity onPress={props.onPress} style={{
                  marginHorizontal: 10,
                  backgroundColor: '#121212',
                  marginVertical: 5,
                  justifyContent: 'center',
                  borderRadius: 10,
                  padding: 10,
            }}>
                  <View style={{ flexDirection: 'row' }}>
                        <Image resizeMode='cover' style={styles.MovieImg} source={{ uri: props.imgUrl }} />
                        <View style={{
                              width: Math.log(Dimensions.get("window").width) + 230,
                              marginVertical: 8,
                              marginHorizontal: 15,
                              alignItems: 'flex-start',
                        }}>
                              <Text numberOfLines={1} style={{
                                    color: 'white',
                                    fontFamily: 'rabar',
                                    fontSize: 16,
                                    overflow: 'hidden',
                                    fontFamily: 'rabar',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                    textTransform: "capitalize",
                                    marginBottom: 10,
                              }}>{props.title}</Text>

                              <Text style={{
                                    marginVertical: 10,
                                    color: 'red',
                                    fontSize: 14,
                                    fontFamily: 'rabar'


                              }}>{props.year}</Text>
                              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }}>
                                    <MaterialCommunityIcons name='label' size={20} color={'red'} />
                                    <Text style={{
                                          color: 'white',
                                          marginVertical: 10,
                                          fontSize: 14,
                                          marginHorizontal: 10,
                                          fontFamily: 'rabar'

                                    }}>{props.label}</Text>


                              </View>
                              {/* <Text
                                    style={{
                                          position: 'absolute',
                                          top: Math.log(Dimensions.get("window").width) + 105,
                                          left: Math.log(Dimensions.get("window").width) + 106,
                                          fontFamily: 'rabar',
                                          color: 'red',
                                          backgroundColor: '#212121',
                                          paddingHorizontal: 15,
                                          paddingVertical: 10,
                                          borderRadius: 10,
                                        
                                    }}
                              >{props.type}</Text> */}
                        </View>
                  </View>
            </TouchableOpacity>
      );
} 