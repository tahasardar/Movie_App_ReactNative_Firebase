import { MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text, Image, Linking } from "react-native";
import { TouchableOpacity } from "react-native";

export default function DefaultScreen() {
      return (
            <View style={{ alignItems: 'center', flex: 1, backgroundColor: '#111111' }}>
                  <Image style={{ width: '100%', height: '40%' }} source={require('../assets/appIcon.png')} />
                  <Text style={{ lineHeight: 50, fontSize: 18, margin: 10, textAlign: 'center', color: "white" }} >Hello I am Taha and here are my personal information and Social account 😘</Text>
                  <Text style={{ fontSize: 18, margin: 10, textAlign: 'center', color: "white", lineHeight: 50 }} >I am Taha study in IT department And this is my firstApp i create and i am from USA i live in canada</Text>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-around', margin: 20, width: '80%' }}>
                        <TouchableOpacity
                              onPress={() => Linking.openURL('https://instagram.com/taha._.sardar')}
                        >
                              <MaterialCommunityIcons name="instagram" size={40} color={'red'} />
                        </TouchableOpacity>
                        <TouchableOpacity
                              onPress={() => Linking.openURL('https://www.snapchat.com/add/taha_mziri?share_id=gGI1FSeGZ6Y&locale=en-US')}
                        >
                              <MaterialCommunityIcons name="snapchat" size={40} color={'yellow'} />
                        </TouchableOpacity>
                        <TouchableOpacity
                              onPress={() => Linking.openURL('https://twitter.com/ayaz__sardar?t=IaDNMaB75a2xLEo58NV8lQ&s=09')}
                        >
                              <MaterialCommunityIcons name="twitter" size={40} color={'skyblue'} />
                        </TouchableOpacity>
                  </View>
            </View>
      )
}