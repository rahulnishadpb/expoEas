import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { View } from 'react-native';
import TabList from './TabList';
import TabContent from './TabContent';

function Tabs(props) {
	const currentTabFromRedux = useSelector(state => state.quotesReducer.index);
	const [currentTab, setCurrentTab] = useState(props.currentTab || currentTabFromRedux || 0);

	function changeTab(_tab, _tabName) {
		_tab !== currentTab && setCurrentTab(_tab);
	}

	return (
		<View style={{ flex: 1 }}>
			<TabList
				tabs={props.tabs}
				currentTab={currentTab}
				changeTab={changeTab}
			/>
			<TabContent
				tabData={props.tabs[currentTab] || {}}
				currentTab={currentTab}
				{...props}
			/>
		</View>
	);
}

export default Tabs;

