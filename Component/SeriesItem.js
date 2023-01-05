import { View, Image, Text,Dimensions } from 'react-native';
import { TouchableOpacity } from 'react-native';
import styles from '../Style/MovieItemStyle';
export default function SeriesItem(props) {
      return (
            <TouchableOpacity onPress={props.onPress} style={styles.MovieContainer}>
                  <View style={styles.MovieContainer}>
                        <Image resizeMode='cover' style={styles.MovieImg2} source={{ uri: props.imgUrl }} />
                        <View style={{
                              width: Math.log(Dimensions.get("window").width) + 240,
                              marginVertical: 3,
                              justifyContent:'flex-end',
                              marginStart: 5,
                        }}>
                              <Text allowFontScaling={false}  numberOfLines={1} style={styles.title2}>{props.title}</Text>

                        </View>
                  </View>
            </TouchableOpacity>
      );
} 