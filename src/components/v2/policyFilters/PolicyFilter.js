import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import createStyles from './style';

const { width } = Dimensions.get('screen');

const PolicyFilter = ({ getValue = () => { }, ...props }) => {
  const [selectedTabs, setSelectedTabs] = useState({ name: 'All', id: 0 });
  const style = useMemo(() => createStyles(), []);
  const [tabsArray, setTabsArray] = useState([
    {
      name: 'All',
      id: 0,
    },
    {
      name: 'Health Insurance',
      id: 3,
    },
    {
      name: 'Car Insurance',
      id: 1,
    },
    {
      name: 'Travel Insurance',
      id: 2,
    },
    {
      name: 'Term Insurance',
      id: 5,
    },
    {
      name: 'Bike Insurance',
      id: 6,
    },
    {
      name: 'Investment Insurance',
      id: 4,
    },
  ]);
  useEffect(() => {
    setSelectedTabs(props.selectedTabs);
  }, [props.selectedTabs]);

  useEffect(() => {
    if (props.tabsArray) {
      setTabsArray(props.tabsArray);
    }
  }, [props?.tabsArray]);

  const calculateWidth = text => {
    // You might use a more accurate width calculation method
    // Here's a simple example based on text length
    if (text.length < 4) {
      return text.length * 18; // Adjust this multiplier as needed
    } else {
      return text.length * 8; // Adjust this multiplier as needed
    }
  };
  const onSelectedTabs = tab => {
    getValue(tab);
  };

  return (
    <View style={style.tabsContainer}>
      <ScrollView
        indicatorStyle={'black'}
        horizontal={true}
        showsHorizontalScrollIndicator={false}>
        <View style={style.tabContainer}>
          {tabsArray.map((tab, i) => {
            const tabWidth = calculateWidth(tab.name);
            return (
              <TouchableOpacity
                key={tab.id}
                onPress={() => {
                  onSelectedTabs(tab);
                }}
                style={[
                  selectedTabs.id == tab.id
                    ? style.filter1Container
                    : style.filterContainer,
                  { width: tabWidth },
                ]}>
                <Text
                  style={
                    selectedTabs.id == tab.id
                      ? style.filter1Text
                      : style.filterText
                  }>
                  {tab.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};
export default PolicyFilter;
