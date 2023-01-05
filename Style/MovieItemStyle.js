import { StyleSheet } from "react-native";
import { Dimensions, PixelRatio } from "react-native";
const window = PixelRatio.get();
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const widthImg = Math.round(screenWidth / window) - (Math.round(window * 15));
const heightImg = Math.round(screenWidth / window) - (Math.round(window * window))
// console.warn((screenWidth * 0.02));
const row = Math.round(window);

// console.warn(Math.round(window*screenWidth)/2);
const styles = StyleSheet.create({
      MovieImg: {
            width: row < 3 ? screenWidth * 0.44 : screenWidth * 0.28,
            height: row < 3 ? screenWidth * 0.65 : screenWidth * 0.44,
            borderRadius: 8,
      },
      singleImag: {
            width: row < 3 ? screenWidth * 0.33 : screenWidth * 0.28,
            height: row < 3 ? screenWidth * 0.5 : screenWidth * 0.43,
            borderRadius: 8,
      },
      MovieImg2: {
            width: screenWidth *0.6,
            height: screenWidth *0.4,
            borderRadius: 10,
      },
      MovieContainer: {
            margin: 5,
      },
      steady: {
            width: screenWidth * 0.26,
            marginVertical: 3,
            marginStart: 5,
            // marginHorizontal: 5,
      },
      yearContainer: {
            flexDirection: 'row-reverse',
            justifyContent: 'space-between',
            marginTop: 7,
            alignItems: 'center',
      },
      title: {
            fontSize: screenWidth * 0.03,
            marginTop: 3,
            color: 'white',
            overflow: 'hidden',
            fontFamily: 'rabar',
            // textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            textTransform: "capitalize",
      },
      title2: {
            fontSize: screenWidth * 0.035,
            marginTop: 8,
            marginBottom: 0,
            fontFamily: 'rabar',
            marginHorizontal: 10,
            color: 'white',
            textAlign: 'right',
            overflow: 'hidden',
            // textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            textTransform: "capitalize",
      },
      smFontSize: {
            fontFamily: 'rabar',
            fontSize: 10,
      },
      year: {
            fontSize: screenWidth * 0.026,
            fontFamily: 'rabar',
            color: 'white',

      },

      type: {
            fontFamily: 'rabar',
            fontSize: screenWidth * 0.02,
            color: 'red',
      }
});

export default styles;