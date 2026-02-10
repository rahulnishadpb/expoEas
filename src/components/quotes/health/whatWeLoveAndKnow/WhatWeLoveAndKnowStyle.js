import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        paddingVertical: 8,
    },
    sectionItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingVertical: 5,
        paddingHorizontal: 10,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        // margin: 12,
        // margitnTop: 0,
        marginHorizontal: 12,
        marginBottom: 5,
    },
    iconContainer: {
        marginRight: 8,
        marginTop: 3,
        justifyContent: 'center',
        alignItems: 'center',
    },
    contentContainer: {
        flex: 1,
    },
    sectionTitle: {
        fontSize: 10,
        fontWeight: '600',
        color: '#1F2937',
    },
    textRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textContent: {
        fontSize: 10,
        color: '#1F2937',
        lineHeight: 18,
        flex: 1,
        flexShrink: 1,
    },
    moreButton: {
        color: '#1976d2',
        fontSize: 10,
        fontWeight: '600',
        marginLeft: 4,
        flexShrink: 0,
    },
    loveSection: {
        backgroundColor: '#e8f8f2',
    },
    knowSection: {
        backgroundColor: '#fff7db',
    },
});

export default styles;

