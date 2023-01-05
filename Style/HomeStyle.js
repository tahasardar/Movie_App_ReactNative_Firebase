import { StyleSheet, Dimensions, PixelRatio } from "react-native";
const window = PixelRatio.get();
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
console.warn(PixelRatio.get());
const homeStyle = StyleSheet.create({
      Container: {
            flex: 1,
            alignItems: 'center',
            backgroundColor: '#212121',
      },
      FlatList: {
            alignItems: 'center',
      },
      Fimage: {
            marginBottom: 0,
            minWidth: '100%',
            height: Math.log(Dimensions.get("window").width) + 550,
      },
      Fview: {
            top: Math.log(Dimensions.get("window").width) + 500,
            left: Math.log(Dimensions.get("window").width) + 10,
            position: 'absolute',
            flexDirection: 'column',
            justifyContent: 'space-between',
      },
      FVtext: {
            color: "white",
            fontSize: (screenWidth / window) / 10,
            marginHorizontal: 10,
            textTransform: "capitalize",
            shadowColor: 'lightgrey',
            shadowOffset: { width: 10, height: 10 },
            shadowRadius: 5,
      },
      FtouchOpacity: {
            justifyContent: 'center',
            alignItems: 'center',
            backgroundColor: 'red',
            padding: 10,
            borderBottomRightRadius: 20,
            borderBottomLeftRadius: 20,
      },
      FtouchOpacity_text: {
            flexDirection: 'row',
            marginHorizontal: 10,
            alignItems: 'center',
            justifyContent: 'space-evenly'
      },
      FtouchOpacity_text2: {
            fontSize: (screenWidth / window) / 10,
            fontFamily: 'rabar',
            color: 'white',
            marginHorizontal: 10,

      },


})

export default homeStyle;