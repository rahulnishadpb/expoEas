const { StyleSheet } = require('react-native');

import getColors from '../../../utilities/Color';

const createStyles = () => {
    const Colors = getColors();
    return StyleSheet.create({
        container: { 
            flex: 1, 
            backgroundColor: 'white' 
        },
        contentBox: { 
            flex: 1, 
            justifyContent: 'center', 
            alignItems: 'center', 
            overflow: 'hidden' 
        },
        titletext: { 
            marginTop: 20, 
            textAlign: 'center', 
            fontSize: 24, 
            fontWeight: '600', 
            color: '#2D2B2E', 
            lineHeight: 34 
        },
        titletext2: { 
            textAlign: 'center', 
            fontSize: 24, 
            fontWeight: '600', 
            color: '#2D2B2E' 
        },
        desciptionText: { 
            marginTop: 20, 
            width: '80%', 
            textAlign: 'center', 
            fontSize: 14, 
            fontWeight: '400', 
            color: '#2D2B2E', 
            lineHeight: 22 
        },
        buttonContainer: { 
            marginBottom: 50, 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            width: '80%', 
            alignSelf: 'center' 
        },
        rightArrowContainer: { 
            alignItems: 'center', 
            justifyContent: 'center' 
        },
        rightArrow: {
            position: 'absolute',
            backgroundColor: '#DAE6FF',
            width: 50,
            height: 50,
            borderRadius: 25,
            alignItems: 'center',
            justifyContent: 'center'
        }
    })
}
export default createStyles;
