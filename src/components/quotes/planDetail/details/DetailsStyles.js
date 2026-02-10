import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	carPlanTab: {
		flex: 1,
		backgroundColor: '#fff',
	},
	quoteTabs: {
		backgroundColor: '#fff',
		borderBottomWidth: 1,
		borderBottomColor: '#e0e0e0',
	},
	tabLink: {
		flexDirection: 'row',
		paddingHorizontal: 16,
	},
	tabItem: {
		paddingHorizontal: 16,
		paddingVertical: 12,
		marginRight: 8,
		borderBottomWidth: 2,
		borderBottomColor: 'transparent',
	},
	activeTab: {
		borderBottomColor: '#007AFF',
	},
	tabText: {
		fontSize: 14,
		color: '#666',
		fontWeight: '500',
	},
	activeTabText: {
		color: '#007AFF',
		fontWeight: '600',
	},
	carPlanTabContent: {
		flex: 1,
		padding: 16,
	},
	investmentContainer: {
		backgroundColor: '#f8f9fa',
	},
	policyWording: {
		flexDirection: 'row',
		alignItems: 'center',
		padding: 12,
		backgroundColor: '#e3f2fd',
		borderRadius: 8,
		marginBottom: 16,
	},
	pdfIcon: {
		width: 24,
		height: 24,
		marginRight: 8,
	},
	policyWordingText: {
		color: '#1976d2',
		fontSize: 14,
		fontWeight: '500',
	},
	quoteTabsGroupContent: {
		backgroundColor: '#fff',
		borderRadius: 12,
		padding: 16,
		marginBottom: 16,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	tabTitle: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 16,
	},
	flexTitleLogo: {
		marginRight: 12,
	},
	logoImage: {
		width: 40,
		height: 40,
		resizeMode: 'contain',
	},
	leftFlexSection: {
		flex: 1,
	},
	groupName: {
		fontSize: 18,
		fontWeight: '600',
		color: '#333',
		marginBottom: 12,
	},
	quoteTabContentItems: {
		marginBottom: 12,
	},
	subGroupName: {
		fontSize: 16,
		fontWeight: '600',
		color: '#333',
		marginBottom: 8,
	},
	featureText: {
		fontSize: 14,
		color: '#666',
		lineHeight: 20,
		marginBottom: 4,
	},
	planDetailsContainer: {
		backgroundColor: '#fff',
		padding: 16,
		borderRadius: 12,
		marginBottom: 16,
	},
	titleContainer: {
		flex: 1,
	},
	perTitle: {
		fontSize: 18,
		fontWeight: '600',
		color: '#333',
		marginBottom: 16,
	},
	policyBtnGroup: {
		flexDirection: 'row',
		marginTop: 8,
	},
	flexSpace: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 8,
	},
	spTitle: {
		fontSize: 14,
		color: '#666',
		flex: 1,
	},
	sStrongs: {
		fontSize: 14,
		fontWeight: '600',
		color: '#333',
		flex: 1,
		textAlign: 'right',
	},
	cardJCss: {
		backgroundColor: '#f8f9fa',
		padding: 16,
		borderRadius: 8,
		marginBottom: 12,
	},
	bodyTitle: {
		fontSize: 16,
		fontWeight: '600',
		color: '#333',
		marginBottom: 8,
	},
	spTitlePre: {
		fontSize: 14,
		color: '#666',
		lineHeight: 20,
	},
	titleContainerBody: {
		flex: 1,
	},
	tooltipBlock: {
		flexDirection: 'row',
		alignItems: 'center',
		marginLeft: 8,
	},
	tipIcon: {
		width: 16,
		height: 16,
		marginRight: 4,
	},
	maturInfo: {
		position: 'absolute',
		top: -10,
		left: 20,
		backgroundColor: '#333',
		padding: 8,
		borderRadius: 4,
		minWidth: 200,
		zIndex: 1000,
	},
	innerListMature: {
		margin: 0,
		paddingLeft: 16,
	},
	innerListMatureItem: {
		fontSize: 12,
		color: '#fff',
		lineHeight: 16,
		marginBottom: 4,
	},
	textSup: {
		fontSize: 10,
		verticalAlign: 'super',
	},
	strategyContainer: {
		backgroundColor: '#fff',
		padding: 16,
		borderRadius: 12,
		marginBottom: 16,
	},
	strategyHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 16,
	},
	strategyTitle: {
		fontSize: 20,
		fontWeight: '600',
		color: '#333',
	},
	textReset: {
		color: '#007AFF',
		fontSize: 14,
		fontWeight: '500',
	},
	strategyRet: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 16,
	},
	listPerformance: {
		fontSize: 14,
		color: '#666',
		marginRight: 8,
	},
	selectCs: {
		borderWidth: 1,
		borderColor: '#ddd',
		borderRadius: 8,
		paddingHorizontal: 12,
		paddingVertical: 8,
		minWidth: 80,
	},
	selectYear: {
		fontSize: 14,
		color: '#333',
	},
	strategyBody: {
		marginBottom: 16,
	},
	strategyBodySection: {
		backgroundColor: '#f8f9fa',
		padding: 16,
		borderRadius: 8,
		marginBottom: 12,
	},
	strategyBodySectionFlex: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	strategyFieldLeft: {
		flex: 1,
		marginRight: 16,
	},
	fieldTextTitle: {
		fontSize: 14,
		fontWeight: '600',
		color: '#333',
		marginBottom: 4,
	},
	allocationWp: {
		marginTop: 4,
	},
	returnsText: {
		fontSize: 12,
		color: '#666',
		marginBottom: 2,
	},
	returnsPer: {
		fontSize: 12,
		fontWeight: '600',
		color: '#007AFF',
	},
	strategyFieldCenter: {
		flex: 1,
		marginRight: 16,
	},
	rangeSlider: {
		width: '100%',
	},
	emiProgressBar: {
		position: 'relative',
		height: 6,
		backgroundColor: '#e0e0e0',
		borderRadius: 3,
		marginBottom: 8,
	},
	fillSlider: {
		height: '100%',
		backgroundColor: '#007AFF',
		borderRadius: 3,
	},
	fillProgress: {
		position: 'absolute',
		top: -8,
		left: 0,
		right: 0,
		height: 22,
		opacity: 0,
	},
	strategyFieldRight: {
		width: 60,
	},
	fieldInp: {
		flexDirection: 'row',
		alignItems: 'center',
		borderWidth: 1,
		borderColor: '#ddd',
		borderRadius: 4,
		paddingHorizontal: 8,
		paddingVertical: 4,
	},
	inputField: {
		flex: 1,
		fontSize: 14,
		color: '#333',
		textAlign: 'center',
	},
	inputPerText: {
		fontSize: 12,
		color: '#666',
		marginLeft: 2,
	},
	strategyFooter: {
		borderTopWidth: 1,
		borderTopColor: '#e0e0e0',
		paddingTop: 16,
	},
	allContainer: {
		backgroundColor: '#f8f9fa',
		padding: 12,
		borderRadius: 8,
		marginBottom: 16,
	},
	contSuccessfull: {
		borderLeftWidth: 4,
		borderLeftColor: '#4CAF50',
	},
	contUnsuccessfull: {
		borderLeftWidth: 4,
		borderLeftColor: '#f44336',
	},
	totalAllocation: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	textErrorDanger: {
		flexDirection: 'row',
		alignItems: 'center',
		color: '#4CAF50',
		fontSize: 12,
		fontWeight: '500',
	},
	allTextTotal: {
		fontSize: 14,
		fontWeight: '600',
	},
	messageSuccessful: {
		color: '#4CAF50',
	},
	messageUnsuccessful: {
		color: '#f44336',
	},
	perAllocation: {
		fontSize: 16,
		fontWeight: '600',
	},
	erMessage: {
		fontSize: 12,
		marginTop: 4,
	},
	errorText: {
		color: '#f44336',
	},
	flexB: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-end',
	},
	mt15px: {
		marginTop: 15,
	},
	strategyFooterLeft: {
		flex: 1,
		marginRight: 16,
	},
	matValue: {
		fontSize: 14,
		color: '#666',
		marginBottom: 4,
	},
	matValuePer: {
		fontSize: 16,
		fontWeight: '600',
		color: '#007AFF',
		marginBottom: 8,
	},
	aedValuesMain: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	aedValues: {
		fontSize: 18,
		fontWeight: '600',
		color: '#333',
		marginRight: 8,
	},
	aedValuesTool: {
		position: 'relative',
	},
	aproxUsd: {
		fontSize: 12,
		color: '#666',
	},
	strategyFooterRight: {
		// Button styles handled separately
	},
	btnReset: {
		backgroundColor: '#007AFF',
		paddingHorizontal: 24,
		paddingVertical: 12,
		borderRadius: 8,
	},
	btnResetDisable: {
		backgroundColor: '#ccc',
	},
	btnResetText: {
		color: '#fff',
		fontSize: 14,
		fontWeight: '600',
		textAlign: 'center',
	},
	btnBorderBtn: {
		borderWidth: 1,
		borderColor: '#ddd',
		paddingHorizontal: 16,
		paddingVertical: 8,
		borderRadius: 4,
		marginHorizontal: 4,
	},
	bgPrimebtn: {
		backgroundColor: '#007AFF',
		borderColor: '#007AFF',
	},
	btnBorderBtnText: {
		fontSize: 14,
		color: '#333',
		textAlign: 'center',
	},
	bgPrimebtnText: {
		color: '#fff',
	},
	matBtn: {
		backgroundColor: '#007AFF',
		paddingHorizontal: 24,
		paddingVertical: 12,
		borderRadius: 8,
		marginTop: 16,
	},
	matBtnText: {
		color: '#fff',
		fontSize: 14,
		fontWeight: '600',
		textAlign: 'center',
	},
	matChangeStrategy: {
		color: '#007AFF',
		fontSize: 14,
		textAlign: 'center',
		marginTop: 8,
	},
	matValueBlock: {
		backgroundColor: '#fff',
		padding: 20,
		borderRadius: 12,
	},
	matToolBox: {
		fontSize: 16,
		fontWeight: '600',
		color: '#333',
		marginBottom: 16,
	},
	matInfoTool: {
		flexDirection: 'row',
		alignItems: 'center',
		marginTop: 8,
	},
	matAedText: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 16,
	},
	matAedValue: {
		fontSize: 24,
		fontWeight: '600',
		color: '#333',
		marginRight: 8,
	},
	resetBody: {
		padding: 20,
	},
	textWidth: {
		fontSize: 16,
		color: '#333',
		textAlign: 'center',
		lineHeight: 24,
	},
	resetFooter: {
		flexDirection: 'row',
		justifyContent: 'space-around',
		padding: 16,
		borderTopWidth: 1,
		borderTopColor: '#e0e0e0',
	},
	innerLine: {
		textDecorationLine: 'underline',
		fontWeight: '600',
	},
});
