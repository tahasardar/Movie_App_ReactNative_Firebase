import { StyleSheet } from "react-native";
import { Dimensions } from "react-native";

const styles = StyleSheet.create({
      colum: {
            flex: 1,
            backgroundColor: '#212121',
            alignItems: 'center',
            justifyContent: 'center',
      },
      mainImg: {
            minWidth: "100%",
            height: Math.log(Dimensions.get("window").width) + 300,
            borderRadius: 10,
      },
      type: {
            position: 'absolute',
            top: Math.log(Dimensions.get("window").width) + 230,
            right: Math.log(Dimensions.get("window").width) + 10,
            backgroundColor: "#121212",
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 10,
            borderWidth: 0.5,
            borderColor: "#ffffff23",

      },
      textType: {
            color: 'red',
            fontFamily: 'rabar',
      },
      row: {
            marginTop: 10,
            flexDirection: 'row',
            marginStart: 20,
      },
      secondImg: {
            width: Math.log(Dimensions.get("window").width) + 110,
            height: Math.log(Dimensions.get("window").width) + 170,
            borderRadius: 10,
      },
      colum2: {
            flexDirection: 'column',
            marginStart: 20,
            justifyContent: "space-evenly",

      },
      titleView: {
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'row',
            marginVertical: 10,
      },
      line: {
            width: '30%',
            borderWidth: 0.5,
            borderColor: 'white'
      },
      title: {
            color: 'white',
            textTransform: 'capitalize',
            textOverflow: 'ellipsis',
            fontFamily: 'rabar',
            whiteSpace: 'nowrap',
            overflow: 'hidden',

      },
      centerItem: {
            alignItems: 'center'
      },
      btnWatch: {
            width: "90%",
            flexDirection:'row',
            backgroundColor: 'red',
            justifyContent: 'center',
            alignItems: 'center',
            padding: 10,
            marginTop: 20,
            borderRadius: 10,
      },
      btnContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',

      },
      descContainer: {
            backgroundColor: '#121212',
            padding: 20,
            margin: 10,
            borderRadius: 10,
      },
      descText: {
            color: 'white',
            textAlign: 'center',
            fontSize: 15,
            fontFamily: 'rabar',
            textAlign: 'center',
            lineHeight: 33,

      },
      btnText: {
            color: 'white',
            fontFamily: 'rabar',
            marginHorizontal:10,
      },
      ov: {
            color: 'white',
            fontFamily: 'rabar',
            fontSize: 16,
            marginVertical: 10,
            marginHorizontal:10,
            
      },
      modal: {
            flex: 1,
            justifyContent: 'center'

      },

      quality: {
            padding: 10,
            alignItems: 'center',
            backgroundColor: "#212121",
            borderRadius: 10,
            marginVertical: 5,

      },
      qualityText: {
            color: 'white',
            fontSize: 16,
            fontFamily: 'rabar',
      }

})
export default styles;