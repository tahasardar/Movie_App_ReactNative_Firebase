import { View, Image, Text } from 'react-native';
import { TouchableOpacity } from 'react-native';
import styles from '../Style/MovieItemStyle';
import Fonts from '../Style/KurdishFont';
export default function MovieItem({ onPress, imgUrl, title, type, year }) {
      return (
            <TouchableOpacity onPress={onPress} style={styles.MovieContainer}>
                  <View className={`m-1`}>
                        <Image style={styles.MovieImg} resizeMode='cover' source={{ uri: imgUrl }} />
                        <View style={styles.steady}>
                              <Text numberOfLines={1} style={styles.title}>{title}</Text>
                              <View style={styles.yearContainer}>
                                    <Text style={styles.type}>{type}</Text>
                                    <Text style={styles.year}>{year}</Text>
                              </View>
                        </View>
                  </View>
            </TouchableOpacity>
      );
} 