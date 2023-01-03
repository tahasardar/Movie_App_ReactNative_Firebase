import { WebView } from 'react-native-webview';
import { StatusBar } from "expo-status-bar";
export default function Player({ route }) {
      return (
            <>
                  <StatusBar hidden />
                  <WebView
                        scalesPageToFit
                        userAgent={'Mozilla/5.0 (Linux; Android 4.1.1; Galaxy Nexus Build/JRO03C) AppleWebKit/535.19 (KHTML, like Gecko) Chrome/18.0.1025.166 Mobile Safari/535.19  '}
                        style={{ backgroundColor: 'black' }}
                        source={{ uri: route.params.url }}
                        allowsFullscreenVideo
                        showsVerticalScrollIndicator
                        showsHorizontalScrollIndicator

                  />
            </>
      )
}
