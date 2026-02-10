import getColors from "../../../utilities/Color";
import { margin } from "../../../utilities/Style";
const { StyleSheet } = require("react-native");

const Colors = getColors();
export default StyleSheet.create({
    preHomeMainContainer :{
        flex:1,
        backgroundColor:Colors.WHITE,
        justifyContent:'center',
      alignItems:'center',
    },
   
    pbLogoImage: {
        width: 320, 
     },
})