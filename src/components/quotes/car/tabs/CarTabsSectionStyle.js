import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    tabsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    tabsList: {
        flex: 1,
    },
    tabsListContent: {
        alignItems: 'center',
    },
    tabItem: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        marginRight: 8,
        borderRadius: 20,
        backgroundColor: '#F5F5F5',
        borderWidth: 1,
        borderColor: '#E0E0E0',
    },
    tabItemActive: {
        backgroundColor: '#007AFF',
        borderColor: '#007AFF',
    },
    tabText: {
        fontSize: 12,
        color: '#333333',
        fontWeight: '500',
    },
    tabTextActive: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    tabsRight: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 12,
    },
    filterButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#E0E0E0',
        backgroundColor: '#FFFFFF',
        marginLeft: 8,
        position: 'relative',
    },
    filterIcon: {
        width: 13,
        height: 12,
        marginRight: 6,
    },
    filterText: {
        fontSize: 14,
        color: '#333333',
    },
    notifySection: {
        position: 'absolute',
        top: -6,
        right: -6,
        backgroundColor: '#FF3B30',
        borderRadius: 10,
        minWidth: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 4,
    },
    notifyText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '600',
    },
});
