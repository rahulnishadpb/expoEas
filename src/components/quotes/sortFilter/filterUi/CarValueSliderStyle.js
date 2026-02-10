import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    progressTitle: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 2,
    },
    titleText: {
        fontSize: 12,
        color: '#666',
        fontWeight: '500',
    },
    progressBarContainer: {
        // marginVertical: 16,
    },
    progressBar: {
        position: 'relative',
        height: 40,
        justifyContent: 'center',
    },
    fillSlider: {
        position: 'absolute',
        height: 4,
        backgroundColor: '#007bff',
        borderRadius: 2,
        top: 18,
        zIndex: 1,
    },
    slider: {
        width: '100%',
        height: 40,
    },
    valueTitle: {
        marginTop: 8,
    },
    valueText: {
        fontSize: 12,
        color: '#333',
        fontWeight: '500',
    },
});

export default styles;

