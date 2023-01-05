import { StyleSheet } from "react-native";
import { Dimensions,PixelRatio } from "react-native";
const window = PixelRatio.get();
const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const styles = StyleSheet.create({
      MovieImg: {
            width: (screenWidth/window)/1.3,
            height: (screenWidth/window)/0.85,
            borderRadius: 8,
      },
      MovieImg2: {
            minWidth: (screenWidth/window)/0.7,
            height: (screenHeight/window)/1.9,
            borderRadius: 10,
      },
      MovieContainer: {
            margin: 5,
      },
      steady: {
            width: screenWidth/window-48,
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
            fontSize: (screenWidth/window)/14,
            marginTop: 3,
            color: 'white',
            overflow: 'hidden',
            fontFamily: 'rabar',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            textTransform: "capitalize",
      },
      title2: {
            fontSize: (screenWidth/window)/11,
            marginTop: 8,
            marginBottom: 0,
            fontFamily: 'rabar',
            marginHorizontal: 10,
            color: 'white',
            textAlign:'right',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            textTransform: "capitalize",
      },
      smFontSize: {
            fontFamily: 'rabar',
            fontSize: 10,
      },
      year: {
            fontSize:(screenWidth/window)/17,
            fontFamily: 'rabar',
            color: 'white',

      },
    
      type: {
            fontFamily: 'rabar',
            fontSize:(screenWidth/window)/18,
            color: 'red',
      }
});

export default styles;