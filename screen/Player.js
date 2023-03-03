import { WebView } from 'react-native-webview';
import { StatusBar } from "expo-status-bar";
import { Platform, View } from 'react-native';

export default function Player({ route }) {
      return (
            <View style={{ flex: 1, backgroundColor: 'black' }}>
                  <StatusBar hidden />
                  <View style={{
                        justifyContent: 'center',
                        marginTop: 20,
                        alignItems: 'center',

                  }}>
                        
                  </View>
                  <WebView
                        scalesPageToFit
                        userAgent={'Mozilla/5.0 (Linux; Android 4.1.1; Galaxy Nexus Build/JRO03C) AppleWebKit/535.19 (KHTML, like Gecko) Chrome/18.0.1025.166 Mobile Safari/535.19  '}
                        style={{ backgroundColor: 'black' }}
                        source={{ uri: route.params.url }}
                        allowsFullscreenVideo
                        showsVerticalScrollIndicator
                        showsHorizontalScrollIndicator

                  />
            </View>
      )
}
