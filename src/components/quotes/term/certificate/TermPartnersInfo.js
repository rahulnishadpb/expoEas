import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SvgUri } from 'react-native-svg';
import styles from './TermPartnersInfoStyle';

export const TermPartnersInfo = (props) => {
	const { insurerPartner, handleToggleCertificate } = props;

	return (
		<View style={styles.cardPartner}>
			{!!insurerPartner &&
				<View style={styles.cardPartnerUl}>
					{insurerPartner.map((insurerPartnerObj, index) => {
						return (
							<TouchableOpacity
								key={index}
								style={[styles.cardPartnerUlItems, styles[insurerPartnerObj.iconText]]}
								onPress={() => handleToggleCertificate(insurerPartnerObj)}
								activeOpacity={0.7}
							>
								<View style={styles.partnerIconBox}>
									<SvgUri
										uri={insurerPartnerObj.icon}
										width={24}
										height={24}
										onError={(error) => {
											console.log('SVG load error:', error);
										}}
									/>
								</View>
								{/* <Text style={styles.partnerText}>{insurerPartnerObj.iconText || 'Certificate'}</Text> */}
							</TouchableOpacity>
						);
					})}
				</View>
			}
		</View>
	);
};

