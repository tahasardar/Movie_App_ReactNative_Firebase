import { StyleSheet, Dimensions, PixelRatio } from "react-native";
const window = PixelRatio.get();
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
// console.warn((screenHeight*screenWidth)/screenHeight);
const modalStyle = StyleSheet.create({
      view1: {
            backgroundColor: '#121212',
            marginHorizontal: 10,
            padding: 10,
            borderRadius: 15,
            marginVertical:window+100,
            // height: (screenHeight*screenWidth)/screenHeight,

      },
      titleText: {
            color: "white",
            fontSize: (screenWidth / window) / 12,
            padding: 10,
            fontFamily: 'rabar',
            textAlign: 'center'
      }
});
export default modalStyle;