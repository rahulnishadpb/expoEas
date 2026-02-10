import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: '#fff',
		padding: 12,
	},

	// PDF Download Button
	pdfButtonContainer: {
		marginBottom: 8,
	},
	pdfButton: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 4,
	},
	pdfIcon: {
		width: 16,
		height: 20,
		marginRight: 6,
	},
	pdfButtonText: {
		fontSize: 11,
		color: '#2563eb',
		fontWeight: '500',
	},

	// Filters Row
	filtersRow: {
		flexDirection: 'row',
		gap: 8,
		// marginBottom: 10,
	},
	filterItem: {
		flex: 1,
	},

	// Search Bar - styled same as dropdowns
	searchContainer: {
		marginBottom: 8,
	},
	searchInputWrapper: {
		flexDirection: 'row',
		alignItems: 'center',
		borderWidth: 1,
		// borderColor: 'gray',
		borderRadius: 8,
		backgroundColor: '#fff',
		paddingHorizontal: 12,
		height: 40,
	},
	searchInput: {
		flex: 1,
		fontSize: 12,
		color: '#333',
	},
	searchIcon: {
		fontSize: 12,
		color: '#888',
	},
	clearSearchBtn: {
		padding: 4,
	},
	clearIcon: {
		fontSize: 16,
		color: '#888',
		fontWeight: '500',
	},

	// Disclaimer
	disclaimerContainer: {
		marginBottom: 10,
		marginTop: 4,
	},
	disclaimerText: {
		fontSize: 10,
		color: '#6b7280',
		lineHeight: 14,
	},

	// Table Styles - shadcn-like
	networkTable: {
		flex: 1,
		borderWidth: 1,
		borderColor: '#e5e7eb',
		borderRadius: 8,
		overflow: 'hidden',
	},
	tableHeader: {
		flexDirection: 'row',
		backgroundColor: '#f9fafb',
		borderBottomWidth: 1,
		borderBottomColor: '#e5e7eb',
	},
	headerCell: {
		paddingVertical: 10,
		paddingHorizontal: 12,
		fontSize: 11,
		fontWeight: '600',
		color: '#374151',
	},
	tableRow: {
		flexDirection: 'row',
		borderBottomWidth: 1,
		borderBottomColor: '#f3f4f6',
		backgroundColor: '#fff',
	},
	hospitalNameCell: {
		flex: 1,
		paddingVertical: 10,
		paddingHorizontal: 12,
		fontSize: 11,
		color: '#1f2937',
		fontWeight: '500',
	},
	hospitalAddressCell: {
		flex: 1,
		paddingVertical: 10,
		paddingHorizontal: 12,
		fontSize: 10,
		color: '#6b7280',
		lineHeight: 14,
	},
	noResult: {
		textAlign: 'center',
		fontSize: 11,
		color: '#9ca3af',
		marginTop: 30,
		padding: 16,
	},

	// Pagination
	paginationContainer: {
		marginTop: 12,
		marginBottom: 8,
		alignItems: 'center',
	},
	pageErrorMsg: {
		fontSize: 10,
		color: '#ef4444',
		marginBottom: 6,
	},
	paginationLinks: {
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		flexWrap: 'wrap',
		gap: 4,
	},
	paginationButton: {
		paddingHorizontal: 10,
		paddingVertical: 6,
		borderRadius: 4,
		borderWidth: 1,
		borderColor: '#e5e7eb',
		backgroundColor: '#fff',
	},
	paginationButtonText: {
		fontSize: 10,
		color: '#6b7280',
		fontWeight: '500',
	},
	skipButton: {
		paddingHorizontal: 8,
		paddingVertical: 6,
		borderRadius: 4,
		borderWidth: 1,
		borderColor: '#2563eb',
		backgroundColor: 'transparent',
	},
	skipButtonText: {
		fontSize: 12,
		color: '#2563eb',
		fontWeight: '600',
	},
	pageNumbers: {
		flexDirection: 'row',
		alignItems: 'center',
		gap: 2,
	},
	paginationPage: {
		paddingHorizontal: 10,
		paddingVertical: 6,
		borderRadius: 4,
		borderWidth: 1,
		borderColor: '#e5e7eb',
		backgroundColor: '#fff',
		minWidth: 32,
		alignItems: 'center',
	},
	activePage: {
		backgroundColor: '#2563eb',
		borderColor: '#2563eb',
	},
	pageText: {
		fontSize: 10,
		color: '#6b7280',
		fontWeight: '500',
	},
	activePageText: {
		color: '#fff',
		fontWeight: '600',
	},

	// Legacy styles kept for compatibility
	quoteTabsGroupContent: {
		flex: 1,
	},
	networkBlockRight: {
		alignItems: 'flex-end',
		marginBottom: 12,
	},
	ntUl: {
		flexDirection: 'column',
		alignItems: 'flex-end',
	},
	networkList: {
		flexDirection: 'row',
		alignItems: 'center',
		padding: 10,
		backgroundColor: '#f9fafb',
		borderRadius: 6,
		borderWidth: 1,
		borderColor: '#e5e7eb',
		marginBottom: 6,
	},
	networkListText: {
		fontSize: 11,
		color: '#2563eb',
		fontWeight: '500',
	},
	networkRegion: {
		flex: 1,
	},
	networkSelection: {
		marginBottom: 12,
	},
	cities: {
		marginBottom: 10,
	},
	type: {
		marginBottom: 10,
	},
	search: {
		marginBottom: 10,
	},
	searchLabel: {
		fontSize: 11,
		fontWeight: '500',
		color: '#374151',
		marginBottom: 6,
	},
	ntContainer: {
		marginBottom: 12,
	},
	tableCell: {
		flex: 1,
		fontSize: 11,
		color: '#1f2937',
	},
	loadingContainer: {
		position: 'absolute',
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: 'rgba(255, 255, 255, 0.8)',
		zIndex: 1000,
	},
});
