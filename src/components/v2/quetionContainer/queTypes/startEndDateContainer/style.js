import getColors from '../../../../../utilities/Color';
const {StyleSheet, Platform} = require('react-native');
const createStyles = () => {
    const Colors = getColors();
    return StyleSheet.create({
        errorMessage: {
            fontSize: 11,
            color: Colors.RED,
          },
    });
}
    export default createStyles;
