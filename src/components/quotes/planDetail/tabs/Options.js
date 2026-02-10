import React, { useState } from 'react';
import { View, FlatList, TouchableOpacity, Text } from 'react-native';
import { styles } from './OptionsStyles';

export default function Options({ content, onOptionSelect }) {
	const options = content.map(item => item.name);

	const [selectedOption, setSelectedOption] = useState(options[0]);

	function handleClick(_option, index) {
		if (_option !== selectedOption) {
			setSelectedOption(_option);
			onOptionSelect && onOptionSelect(index);
		}
	}

	const renderOptionItem = ({ item, index }) => {
		const isSelected = item === selectedOption;
		return (
			<TouchableOpacity
				key={index}
				style={[
					styles.linkTabLi,
					isSelected && styles.activeLinkTabLi,
				]}
				onPress={() => handleClick(item, index)}
				activeOpacity={0.7}
			>
				<Text style={[
					styles.linkTabText,
					isSelected && styles.activeLinkTabText,
				]}>
					{item}
				</Text>
			</TouchableOpacity>
		);
	};

	return (
		<View style={styles.tabsLinkTab}>
			<FlatList
				data={options}
				renderItem={renderOptionItem}
				keyExtractor={(item, index) => index.toString()}
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.linkTabUi}
			/>
		</View>
	);
}
