import {
      TouchableOpacity,
      Text,
} from 'react-native'
import styles from '../Style/MovieScreenStyle'
export default function QualityItem({ onPress, text }) {
      return (
            <TouchableOpacity onPress={onPress} style={styles.quality}>
                  <Text allowFontScaling={false} style={styles.qualityText}>{text}</Text>
            </TouchableOpacity>
      )
}