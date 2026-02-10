import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import styles from './QuoteCardLogoSectionStyle';
import Icons from '../../../../utilities/IconsV2';
import BadgeSheild from '../../car/badge/BadgeSheild';

const QuoteCardLogoSection = ({ quote, clickHandler }) => {
	const showPbAdvantage = quote?.isPbAdvantage == 1;

	return (
		<View style={styles.cardAMainProductLeft}>
			{quote?.providerId === 19 && (
				<View style={styles.sliderDamanTag}>
					<View style={styles.exDamText}>
						<Text style={styles.exDamText}>Exclusively on Policybazaar</Text>
						<Image
							source={Icons.IC_INFORMATION}
							style={styles.pbWhiteIcon}
							resizeMode="contain"
						/>
					</View>
				</View>
			)}
			<View style={styles.planHeaderContainer}>
				<View style={styles.productLogoBlock}>
					<Image
						source={{ uri: quote.providerLogo }}
						style={styles.providerLogo}
						resizeMode="contain"
					/>
				</View>
					<TouchableOpacity
						style={styles.planHeaderRight}
						onPress={(e) => {
							clickHandler && clickHandler(quote);
						}}
						activeOpacity={0.7}
					>
						<View style={styles.planHeaderTitleContainer}>
						<Text style={styles.planHeaderTitle}>
							{quote.planName}
						</Text>
						{showPbAdvantage && <BadgeSheild quote={quote} />}
						</View>
					</TouchableOpacity>
			</View>
		</View>
	);
};

export default React.memo(QuoteCardLogoSection);
