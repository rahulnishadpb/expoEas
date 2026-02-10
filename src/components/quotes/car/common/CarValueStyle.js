import { StyleSheet, Platform } from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
    const Colors = getColors();
    return StyleSheet.create({
        filterCarValue: {
            flexDirection: 'column',
            alignItems: 'flex-start',
            paddingVertical: 0,
            position: 'relative',
        },
        carValueLabel: {
            position: 'absolute',
            top: -2,
            left: 8,
            fontSize: 10,
            fontWeight: '500',
            color: Colors.V2_Text || '#333333',
            backgroundColor: Colors.WHITE,
            paddingHorizontal: 4,
            zIndex: 1,
        },
        valueButton: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 12,
            paddingVertical: 10,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: '#e0e0e0',
            backgroundColor: Colors.WHITE,
            width: '100%',
            maxWidth: 120,
            minWidth: 120,
            marginTop: 4,
        },
        valueButtonText: {
            fontSize: 11,
            fontWeight: '500',
            color: '#333333',
            flex: 1,
        },
        editIcon: {
            width: 12,
            height: 12,
            tintColor: '#0065ff',
        },
    });
};

export default createStyles;

