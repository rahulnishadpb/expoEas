import { StyleSheet, Platform } from 'react-native';
import getColors from '../../../../utilities/Color';

const createStyles = () => {
    const Colors = getColors();
    return StyleSheet.create({
        stickyFilter: {
            position: 'relative',
            zIndex: 10,
            backgroundColor: Colors.WHITE,
        },
        mainContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingHorizontal: 16,
            paddingVertical: 10,
        },
        carValueContainer: {
            flex: 1,
            marginRight: 12,
        },
        rightSection: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
            flexShrink: 0,
        },
        companyCarQuestionContainer: {
            flexDirection: 'row',
            alignItems: 'center',
            marginRight: 12,
            position: 'relative',
        },
        newLabel: {
            position: 'absolute',
            top: -8,
            left: -8,
            backgroundColor: '#ff6b35',
            borderRadius: 4,
            paddingHorizontal: 6,
            paddingVertical: 2,
            zIndex: 1,
            ...Platform.select({
                ios: {
                    shadowColor: Colors.BLACK,
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.2,
                    shadowRadius: 2,
                },
                android: {
                    elevation: 3,
                },
            }),
        },
        newLabelText: {
            color: Colors.WHITE,
            fontSize: 9,
            fontWeight: '700',
            textTransform: 'uppercase',
            letterSpacing: 0.5,
        },
        questionBubble: {
            backgroundColor: '#1a365d',
            borderRadius: 12,
            maxWidth: 130,
            paddingHorizontal: 14,
            paddingVertical: 10,
            position: 'relative',
            // Speech bubble tail pointing right
            ...Platform.select({
                ios: {
                    shadowColor: Colors.BLACK,
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.15,
                    shadowRadius: 4,
                },
                android: {
                    elevation: 4,
                },
            }),
        },
        questionBubbleTail: {
            position: 'absolute',
            right: -8,
            top: '50%',
            marginTop: -8,
            width: 0,
            height: 0,
            borderTopWidth: 8,
            borderTopColor: 'transparent',
            borderBottomWidth: 8,
            borderBottomColor: 'transparent',
            borderLeftWidth: 8,
            borderLeftColor: '#1a365d',
        },
        questionText: {
            fontSize: 13,
            color: Colors.WHITE,
            lineHeight: 18,
            fontWeight: '500',
        },
        healthBtnFilter: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 14,
            paddingVertical: 10,
            borderRadius: 8,
            backgroundColor: '#e3f2fd',
            position: 'relative',
            minWidth: 44,
            minHeight: 44,
            ...Platform.select({
                ios: {
                    shadowColor: Colors.BLACK,
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.1,
                    shadowRadius: 2,
                },
                android: {
                    elevation: 2,
                },
            }),
        },
        filterIcon: {
            width: 20,
            height: 20,
            tintColor: '#1976d2',
        },
        countFilter: {
            position: 'absolute',
            top: -4,
            right: -4,
            backgroundColor: '#4caf50',
            borderRadius: 10,
            minWidth: 20,
            height: 20,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 4,
            borderWidth: 2,
            borderColor: Colors.WHITE,
        },
        countFilterText: {
            color: Colors.WHITE,
            fontSize: 12,
            fontWeight: 'bold',
        },
    });
};

export default createStyles;

