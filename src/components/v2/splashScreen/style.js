import getColors from "../../../utilities/Color";
import { margin } from "../../../utilities/Style";

const { StyleSheet } = require("react-native");
const Colors = getColors();

export default StyleSheet.create({
    splashScreenMainContainer :{
        flex:1,
        backgroundColor:Colors.WHITE,
    },
    splashScreenLogoImg:{
        height: 44,
        width: 277.9,
       ...margin(170,56,1,56)
    }
})
