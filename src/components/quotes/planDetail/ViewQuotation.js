import React, { useState } from 'react';
import {
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
  Linking,
} from 'react-native';
import { useSelector } from 'react-redux';
import { getViewQuotePdfLink } from '../../v2/quotesV2/api/quoteApiCall.js';
import { SvgUri } from 'react-native-svg';
import Icons from '../../../utilities/IconsV2.js';

function ViewQuotation({ quote, updateLoadingStatus, label, icon }) {
	const { enquiryId, refUrl } = useSelector(state => state.quotesReducer);
	const [isVisible] = useState(true);

	const handleViewQuotation = () => {
		updateLoadingStatus(true);
		getViewQuotePdfLink(enquiryId, quote.planId, quote.copaymentGroupId, quote.subTpaId, refUrl)
			.then((res) => {
				if (res.quotationPdf.signedUrl !== '') {
					Linking.openURL(res.quotationPdf.signedUrl).catch((err) => {
						Alert.alert('Error', 'Unable to open the quotation');
						console.error('Error opening URL:', err);
					});
				}
			})
			.catch((error) => {
				Alert.alert('Error', 'Unable to load quotation');
				console.error('Error fetching quotation:', error);
			})
			.finally(() => updateLoadingStatus(false));
	};

	if (!isVisible) {
		return null;
	}

	const iconSource = icon || Icons.IC_VIEW_QUOTATION;
	const isSvg = typeof iconSource === 'string' && (iconSource.endsWith('.svg') || iconSource.includes('.svg'));

	return (
		<TouchableOpacity
			style={styles.button}
			onPress={handleViewQuotation}
			activeOpacity={0.7}
		>
			{isSvg ? (
				<SvgUri
					uri={iconSource}
					width={14}
					height={14}
					style={styles.icon}
				/>
			) : (
				<Image
					source={iconSource}
					style={styles.icon}
					resizeMode="contain"
				/>
			)}
			<Text style={styles.label}>{label || 'View Quotation'}</Text>
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    // width: '48%',
  },
  icon: {
    marginRight: 6,
  },
  label: {
    fontSize: 12,
    color: '#007bff',
    fontWeight: '500',
  },
});

export default ViewQuotation;
