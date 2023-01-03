import { StyleSheet } from "react-native";
import { Dimensions } from "react-native";
const window = Dimensions.get('window');
const styles = StyleSheet.create({
      MovieImg: {
            minWidth: Math.log(Dimensions.get("window").width) + 110,
            minHeight: Math.log(Dimensions.get("window").width) + 165,
            borderRadius: 8,
      },
      MovieImg2: {
            width: Math.log(Dimensions.get("window").width) + 250,
            height: Math.log(Dimensions.get("window").width) + 150,
            borderRadius: 10,
      },
      MovieContainer: {
            margin: 5,
      },
      steady: {
            width: Math.log(Dimensions.get("window").width) + 95,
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
            fontSize: 12,
            marginTop: 3,
            color: 'white',
            overflow: 'hidden',
            fontFamily: 'rabar',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            textTransform: "capitalize",
      },
      title2: {
            fontSize: 16,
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
            fontFamily: 'rabar',
            color: 'white',

      },
    
      type: {
            fontFamily: 'rabar',
            // fontWeight: 'bold',
            color: 'red',
      }
});

export default styles;