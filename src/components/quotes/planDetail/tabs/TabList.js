import React from 'react';
import { View, FlatList, TouchableOpacity, Text, StyleSheet } from 'react-native';

const TabList = ({ tabs, currentTab, changeTab }) => {
	const renderTabItem = ({ item, index }) => {
		const isSelectedTab = currentTab === index;
		return (
			<TouchableOpacity
				onPress={() => changeTab(index, item.name)}
				style={[
					styles.tabItem,
					isSelectedTab && styles.activeTab,
				]}
				activeOpacity={0.7}
			>
				<Text style={[
					styles.tabText,
					isSelectedTab && styles.activeTabText,
				]}>
					{item.name}
				</Text>
			</TouchableOpacity>
		);
	};

	return (
		<View style={styles.tabsContainer}>
			<FlatList
				data={tabs}
				renderItem={renderTabItem}
				keyExtractor={(item, index) => index.toString()}
				horizontal
				showsHorizontalScrollIndicator={false}
				contentContainerStyle={styles.scrollContent}
			/>
		</View>
	);
};

const styles = StyleSheet.create({
	tabsContainer: {
		backgroundColor: '#fff',
		borderBottomWidth: 1,
		borderBottomColor: '#e0e0e0',
	},
	scrollContent: {
		paddingHorizontal: 12,
	},
	tabItem: {
		paddingHorizontal: 12,
		paddingVertical: 8,
		marginRight: 6,
		borderBottomWidth: 2,
		borderBottomColor: 'transparent',
	},
	activeTab: {
		borderBottomColor: '#007AFF',
	},
	tabText: {
		fontSize: 11,
		color: '#666',
		fontWeight: '500',
	},
	activeTabText: {
		color: '#007AFF',
		fontWeight: '600',
	},
});

export default TabList;

