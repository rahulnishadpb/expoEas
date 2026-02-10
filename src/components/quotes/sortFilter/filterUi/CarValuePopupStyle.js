import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
        backgroundColor: '#FFF',
        position: 'relative',
    },
    headerTitleContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    headerTitleText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    tooltipContainer: {
        marginLeft: 8,
    },
    tooltipIcon: {
        width: 16,
        height: 16,
    },
    closeButton: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F5F5F5',
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 12,
    },
    closeButtonText: {
        fontSize: 20,
        color: '#666',
        fontWeight: 'bold',
    },
    backdropClose: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    container: {
        flex: 1,
        backgroundColor: '#FFF',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
    },
    contentWrapper: {
        padding: 14,
    },
    sliderLabels: {
        marginBottom: 16,
    },
    labelText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        textAlign: 'center',
    },
    offerIdvContainer: {
        marginBottom: 20,
        alignItems: 'center',
    },
    offerIdvContent: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 6,
        paddingHorizontal: 10,
        backgroundColor: '#afcaf5',
        borderRadius: 50,
        alignSelf: 'center',
    },
    countInsurer: {
        fontSize: 14,
        fontWeight: '600',
        color: '#007BFF',
        backgroundColor: '#fff',
        borderRadius: 40,
        paddingHorizontal: 10,
        paddingVertical: 4,
        marginRight: 8,
    },
    countInsurerText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#0056b3',
    },
    offerText: {
        fontSize: 12,
        color: '#000',
        fontWeight: '500',
    },
    separator: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 20,
        position: 'relative',
    },
    separatorLine: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: 1,
        backgroundColor: '#E0E0E0',
    },
    separatorText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#999',
        backgroundColor: '#FFF',
        paddingHorizontal: 12,
        zIndex: 1,
    },
    infoContent: {
        padding: 16,
        marginHorizontal: 10,
        marginBottom: 16,
        backgroundColor: '#fffdd3',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 4,
    },
    noteText: {
        fontSize: 12,
        color: '#052f5f',
        lineHeight: 18,
        marginBottom: 8,
    },
});

export default styles;

