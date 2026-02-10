import { StyleSheet, Platform } from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
    const Colors = getColors();
    return StyleSheet.create({
        floatingQuotes: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            alignItems: 'center',
            paddingHorizontal: 16,
            paddingTop: Platform.OS === 'ios' ? 50 : 20,
        },
        floatingNotification: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: Colors.BLUE10 || '#007AFF',
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderRadius: 8,
            minHeight: 50,
            width: '100%',
            maxWidth: '90%',
            ...Platform.select({
                ios: {
                    shadowColor: Colors.BLACK,
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 6,
                },
                android: {
                    elevation: 8,
                },
            }),
        },
        countdownSection: {
            backgroundColor: Colors.WHITE,
            borderRadius: 20,
            width: 40,
            height: 40,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
        },
        countdown: {
            fontSize: 18,
            fontWeight: 'bold',
            color: Colors.BLUE10 || '#007AFF',
        },
        notificationText: {
            flex: 1,
            fontSize: 14,
            fontWeight: '600',
            color: Colors.WHITE,
            textAlign: 'left',
        },
    });
};

export default createStyles;

