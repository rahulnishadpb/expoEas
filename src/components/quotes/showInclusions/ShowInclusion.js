import React from 'react';
import { View, Text } from 'react-native';
import styles from './ShowInclusionStyle';

export const ShowInclusions = ( { inclusions, blockClass } ) => {

	const _displayInclusions = inclusions?.length >= 2 ? inclusions.slice(0, 2) : inclusions;

	return (
		<View style={[styles.container, styles[blockClass]]}>
			<View style={[styles.itemsContainer, styles[`items--${blockClass}`]]}>
				{_displayInclusions?.map(
					( inclusion, index ) => (
						<View key={index} style={styles.inclusionItems}>
							<Text style={styles.inclusionText}>
								{inclusion.title}
							</Text>
						</View>
					)
				)}
			</View>
		</View>
	);
};
