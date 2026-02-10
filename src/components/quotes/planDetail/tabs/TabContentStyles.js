import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	tabsBody: {
		flex: 1,
		paddingHorizontal: 12,
		paddingTop: 12,
	},
	leftRightPadding: {
		paddingHorizontal: 12,
	},
	policyDetailsSection: {
		paddingTop: 6,
	},
	tabsBodyItems: {
		backgroundColor: '#fff',
		marginBottom: 8,
		borderRadius: 6,
		padding: 10,
		paddingBottom: 3,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 1,
		},
		shadowOpacity: 0.08,
		shadowRadius: 1,
		elevation: 1,
		borderWidth: 1,
		borderColor: '#e6e6e6',
	},
	logoSection: {
		marginRight: 8,
	},
	logo: {
		width: 24,
		height: 24,
	},
	containerDetails: {
		flex: 1,
	},
	tabTitleWrap: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 4,
	},
	tabTitles: {
		fontSize: 12,
		fontWeight: '600',
		color: '#333',
		flex: 1,
	},
	tabTitlesWithLogo: {
		marginLeft: 0,
	},
	arrowDownBtn: {
		padding: 4,
		justifyContent: 'center',
		alignItems: 'center',
	},
	tabsInformation: {
		marginTop: 4,
	},
	tabSubTitles: {
		fontSize: 11,
		fontWeight: '600',
		color: '#555',
		marginBottom: 2,
		marginTop: 6,
	},
	tabParagraph: {
		marginBottom: 4,
	},
	pInfo: {
		fontSize: 11,
		color: '#666',
		lineHeight: 16,
		marginBottom: 2,
	},
	coPayHeading: {
		fontSize: 11,
		fontWeight: '600',
		color: '#333',
		marginBottom: 4,
		marginTop: 8,
	},
	coPayText: {
		fontSize: 10,
		color: '#666',
		lineHeight: 14,
		fontStyle: 'italic',
	},
	notCoveredText: {
		fontSize: 11,
		color: '#999',
		fontStyle: 'italic',
	},
});
