import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Image, Text, Dimensions } from 'react-native';
import { TouchableOpacity, PixelRatio } from 'react-native';
import styles from '../Style/MovieItemStyle';
export default function SearchItem(props) {
      const window = PixelRatio.get();
      const row = Math.round(window);
      const screenWidth = Dimensions.get('window').width;
      const screenHeight = Dimensions.get('window').height;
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
                        <Image resizeMode='cover' style={styles.singleImag} source={{ uri: props.imgUrl }} />
                        <View style={{
                              width: Math.log(Dimensions.get("window").width) + 230,
                              marginVertical: 8,
                              marginHorizontal: 15,
                              alignItems: 'flex-start',
                        }}>
                              <Text allowFontScaling={false} numberOfLines={1} style={{
                                    color: 'white',
                                    fontFamily: 'rabar',
                                    fontSize: row <3 ? screenWidth * 0.04: screenWidth * 0.036,
                                    overflow: 'hidden',
                                    marginEnd: row <3 ?screenWidth * 0.15: screenWidth * 0.07,
                                    fontFamily: 'rabar',
                                    textOverflow: 'ellipsis',
                                    whiteSpace: 'nowrap',
                                    textTransform: "capitalize",
                                    marginBottom: 10,
                              }}>{props.title}</Text>

                              <Text allowFontScaling={false} style={{
                                    marginVertical: 10,
                                    color: 'red',
                                    fontSize: row <3 ? screenWidth * 0.035: screenWidth * 0.03,
                                    fontFamily: 'rabar'


                              }}>{props.year}</Text>
                              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }}>
                                    <MaterialCommunityIcons name='label' size={ row <3 ? screenWidth * 0.06:screenWidth * 0.05} color={'red'} />
                                    <Text allowFontScaling={false} style={{
                                          color: 'white',
                                          marginVertical: 10,
                                          fontSize:row <3 ? screenWidth * 0.035: screenWidth * 0.03,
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