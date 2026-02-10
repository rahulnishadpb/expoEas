import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useSelector } from 'react-redux';
import { useSortFilter } from '../sortFilter/SortFilterProvider';
import { SvgUri } from 'react-native-svg';

// All Plans Icon Component
const AllPlansIcon = () => (
  <View style={styles.iconWrapper}>
    <SvgUri
      uri="https://cdnqa.policybazaar.ae/quote/new/src/assets/images/non-advantage.svg"
      width={24}
      height={24}
    />
  </View>
);

// PB Advantage Icon Component
const PBAdvantageIcon = () => (
  <View style={styles.iconWrapper}>
    <Image
      source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/pb-advantage-icon.png' }}
      style={styles.advantageIcon}
      resizeMode="contain"
    />
  </View>
);

function AdvantageSort({ value }) {
  const { sorts } = useSelector(state => state.filterpopupReducer);
  const { applyFilterAndSort, setGlobalSorts, globalSorts } = useSortFilter();

  const isInitialChecked = globalSorts?.some(item => item.filterSortMasterId === value?.id);
  const [isCurrentChecked, setIsCurrentChecked] = useState(isInitialChecked);

  useEffect(() => {
    setIsCurrentChecked(sorts?.some(item => item.filterSortMasterId === value?.id));
  }, [sorts, value?.id]);

  const handleClick = () => {
    const newSorts = isCurrentChecked ? [] : [{ filterSortMasterId: value?.id, value: '' }];
    setGlobalSorts(newSorts);
    applyFilterAndSort(false, newSorts);
  };

  return (
    <View style={styles.toggleAdvantage}>
      <TouchableOpacity
        style={[
          styles.advnToggle,
          !isCurrentChecked && styles.active,
        ]}
        onPress={handleClick}
        activeOpacity={0.7}
      >
        <AllPlansIcon />
        <Text style={[
          styles.toggleText,
          !isCurrentChecked && styles.activeText,
        ]}>
          All Plans
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.advnToggle,
          isCurrentChecked && styles.active,
        ]}
        onPress={handleClick}
        activeOpacity={0.7}
      >
        <PBAdvantageIcon />
        <Text style={[
          styles.toggleText,
          isCurrentChecked && styles.activeText,
        ]}>
          PB Advantage
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  toggleAdvantage: {
    flexDirection: 'row',
    marginTop: 16,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#D1D5DB',
    overflow: 'hidden',
    marginHorizontal: 12,
    backgroundColor: '#FFFFFF',
    padding: 4,
  },
  advnToggle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'transparent',
    borderRadius: 20,
  },
  active: {
    backgroundColor: '#E8F1FA',
  },
  toggleText: {
    fontSize: 13,
    color: '#1F2937',
    marginLeft: 8,
    fontWeight: '600',
  },
  activeText: {
    color: '#1F2937',
  },
  iconWrapper: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  advantageIcon: {
    width: 24,
    height: 24,
  },
});

export default AdvantageSort;

