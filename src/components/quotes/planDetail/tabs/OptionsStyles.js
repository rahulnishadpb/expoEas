import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	tabsLinkTab: {
		backgroundColor: '#f8f9fa',
		borderBottomWidth: 1,
		borderBottomColor: '#e0e0e0',
		paddingVertical: 6,
	},
	linkTabUi: {
		paddingHorizontal: 12,
	},
	linkTabLi: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		marginRight: 6,
		borderRadius: 16,
		backgroundColor: '#fff',
		borderWidth: 1,
		borderColor: '#e0e0e0',
	},
	activeLinkTabLi: {
		backgroundColor: '#007AFF',
		borderColor: '#007AFF',
	},
	linkTabText: {
		fontSize: 11,
		color: '#666',
		fontWeight: '500',
		textAlign: 'center',
	},
	activeLinkTabText: {
		color: '#fff',
		fontWeight: '600',
	},
});
