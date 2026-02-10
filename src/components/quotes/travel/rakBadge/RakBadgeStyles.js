import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    badgeGreen: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4CAF50',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginVertical: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    rkBadgeSvg: {
        marginRight: 8,
    },
    imageFluid: {
        width: 20,
        height: 20,
    },
    rkData: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    checkIcn: {
        marginRight: 6,
    },
    badgeText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
        flex: 1,
    },
});

export { styles };
