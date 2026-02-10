import React, { useRef } from 'react';
import { View, Text, TouchableOpacity, Modal, Image, Linking, Alert } from 'react-native';
import styles from './TermPartnerCertificatePopupStyle';
import Icons from '../../../../utilities/IconsV2';

export const TermPartnerCertificatePopup = (props) => {
	const BannerRef = useRef(null);
	const { insurerPartner, handleToggleCertificate, isVisible } = props;

	const handleViewMore = async () => {
		if (insurerPartner?.certificatepdf) {
			try {
				const supported = await Linking.canOpenURL(insurerPartner.certificatepdf);
				if (supported) {
					await Linking.openURL(insurerPartner.certificatepdf);
				} else {
					Alert.alert('Error', 'Cannot open this URL');
				}
			} catch (error) {
				Alert.alert('Error', 'Failed to open URL');
			}
		}
	};

	return (
		<Modal
			visible={isVisible}
			transparent={true}
			animationType="fade"
			onRequestClose={() => handleToggleCertificate(BannerRef)}
		>
			<View style={styles.certificatePopup}>
				<View style={styles.certificateOverlay}>
					<TouchableOpacity
						style={styles.close}
						ref={BannerRef}
						onPress={() => handleToggleCertificate(BannerRef)}
						activeOpacity={0.7}
					>
						<Image source={Icons.IC_CLOSEBLACK} style={styles.closeIcon} />
					</TouchableOpacity>
					<View style={styles.overlayContent}>
						<Text style={styles.certificateText}>
							{insurerPartner?.certificateText || insurerPartner?.logoText}
							{insurerPartner?.certificatepdf && (
								<Text style={styles.headingAnchor} onPress={handleViewMore}>
									{' View More'}
								</Text>
							)}
						</Text>
						<View style={styles.certificateImageContainer}>
							<Image
								source={{ uri: insurerPartner?.certificate }}
								style={styles.certificateImage}
								resizeMode="contain"
								onError={(error) => {
									console.log('Certificate image load error:', error);
								}}
								onLoad={() => console.log('Certificate image loaded successfully')}
							/>
						</View>
					</View>
				</View>
			</View>
		</Modal>
	);
};
