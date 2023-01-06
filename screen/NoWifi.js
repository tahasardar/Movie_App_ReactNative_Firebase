import { MaterialCommunityIcons } from "@expo/vector-icons"
import { View, Text, Dimensions } from "react-native"
import { TouchableOpacity } from "react-native";

export default function NoWifi({checkNet}) {
      const width = Dimensions.get('window').width;
      return (
            <View style={{ justifyContent: 'center', alignItems: 'center', flex: 1, backgroundColor: "#212121" }}>
                  <MaterialCommunityIcons style={{ marginVertical: 30 }} name="wifi-cancel" size={width * 0.4} color={'red'} />
                  <Text style={{ fontFamily: 'rabar', color: 'white', fontSize: width * 0.07, marginBottom: 40 }}>هێلا ئەنترنێتێ نینە</Text>
                  <TouchableOpacity
                  onPress={checkNet}
                        style={{
                              backgroundColor: '#121212',
                              paddingVertical: 10,
                              paddingHorizontal: 20,
                              borderRadius: 10,
                        }}
                  >
                        <Text style={{ fontFamily: 'rabar', color: 'white', fontSize: width * 0.05 }}>دوبارە هەولبدە</Text>
                  </TouchableOpacity>
            </View>
      )
}