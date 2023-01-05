import { View, Image, Text } from 'react-native';
import { TouchableOpacity } from 'react-native';
import styles from '../Style/MovieItemStyle';
export default function MovieItem(props) {
      return (
            <TouchableOpacity onPress={props.onPress} style={styles.MovieContainer}>
                  <View style={styles.MovieContainer}>
                        <Image resizeMode='cover' style={styles.MovieImg} source={{ uri: props.imgUrl }} />
                        <View style={styles.steady}>
                              <Text allowFontScaling={false}  numberOfLines={1} style={styles.title}>{props.title}</Text>
                              <View style={styles.yearContainer}>
                                    <Text allowFontScaling={false}  style={styles.type}>{props.type}</Text>
                                    <Text allowFontScaling={false}  style={styles.year}>{props.year}</Text>
                              </View>
                        </View>
                  </View>
            </TouchableOpacity>
      );
} 