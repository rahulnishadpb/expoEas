import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
	fundDetailsContainer: {
		backgroundColor: '#fff',
		marginBottom: 16,
		borderRadius: 12,
		padding: 16,
		shadowColor: '#000',
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.1,
		shadowRadius: 4,
		elevation: 3,
	},
	fundDetailsHeader: {
		marginBottom: 16,
	},
	fnBlock: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 12,
	},
	fundTitle: {
		fontSize: 16,
		fontWeight: '600',
		color: '#333',
		flex: 1,
	},
	fundName: {
		fontSize: 14,
		fontWeight: '500',
		color: '#666',
		marginRight: 8,
	},
	badgeRisk: {
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 16,
		fontSize: 12,
		fontWeight: '600',
		textAlign: 'center',
		minWidth: 80,
	},
	riskColorModerate: {
		backgroundColor: '#FFA500',
		color: '#fff',
	},
	riskColorAggressive: {
		backgroundColor: '#FF4444',
		color: '#fff',
	},
	riskColorConservative: {
		backgroundColor: '#4CAF50',
		color: '#fff',
	},
	fundItemFlx: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
		marginBottom: 8,
	},
	fundSize: {
		backgroundColor: '#f8f9fa',
		padding: 12,
		borderRadius: 8,
	},
	fundTitleRight: {
		fontSize: 16,
		fontWeight: '600',
		color: '#007AFF',
	},
	buttonText: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 16,
		paddingVertical: 10,
		backgroundColor: '#007AFF',
		borderRadius: 8,
		marginTop: 8,
	},
	buttonTextLabel: {
		color: '#fff',
		fontSize: 14,
		fontWeight: '500',
		marginLeft: 8,
	},
	downloadIcon: {
		width: 16,
		height: 16,
		tintColor: '#fff',
	},
	fundDetailsBody: {
		flexDirection: 'row',
		flexWrap: 'wrap',
		justifyContent: 'space-between',
	},
	fundDetailsItems: {
		width: '48%',
		marginBottom: 12,
	},
	fundDetailsItemsInner: {
		padding: 16,
		borderRadius: 8,
		minHeight: 80,
		justifyContent: 'center',
		alignItems: 'center',
	},
	bgColor1: {
		backgroundColor: '#E3F2FD',
	},
	bgColor2: {
		backgroundColor: '#F3E5F5',
	},
	bgColor3: {
		backgroundColor: '#E8F5E8',
	},
	bgColor4: {
		backgroundColor: '#FFF3E0',
	},
	perSmallText: {
		fontSize: 12,
		color: '#666',
		textAlign: 'center',
		marginBottom: 4,
		fontWeight: '500',
	},
	featureValue: {
		fontSize: 16,
		fontWeight: '600',
		color: '#333',
		textAlign: 'center',
	},
});
