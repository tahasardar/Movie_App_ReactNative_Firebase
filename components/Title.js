import styles from "../Style/MovieScreenStyle"
import { View, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
export default function Title({ text, name }) {
      return (
            <View
                  style={styles.titleView}
            >
                  <View
                        style={styles.line}
                  ></View>
                  <View style={{ marginHorizontal: 10, flexDirection: 'row', alignItems: 'center' }}>
                        <MaterialCommunityIcons  name={name} size={20} color='red' />
                        <Text allowFontScaling={false} style={styles.ov}>{text}</Text>
                  </View>
                  <View
                        style={styles.line}
                  ></View>
            </View>
      )
}