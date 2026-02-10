import { StyleSheet, View } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import SortFilterProvider from '../sortFilter/SortFilterProvider';
import AdvantageSort from './AdvantageSort';

const SORT_FILTER_MASTER_ID = 0;

const HealthTopElementContainer = (props) => {
  const filtersData = useSelector(state => state.filterpopupReducer.filtersData);

  const { getQuotes = () => {}, abortV2Calls } = props || {};

  const sortFilter = filtersData?.find(item => item.displayName === 'Sort');
  const valueObj = sortFilter?.values?.find(value => value.id === 44) || null;
  const hasPbAdvantageSort = sortFilter?.values?.some(value => value.id === 44) || false;

  if (!hasPbAdvantageSort) {return null;}

  return (
    <View style={styles.container}>
      <SortFilterProvider
        closeFilter={() => null}
        getQuotes={getQuotes}
        filterMasterID={SORT_FILTER_MASTER_ID}
        abortV2Calls={abortV2Calls}
      >
        <AdvantageSort value={valueObj} />
      </SortFilterProvider>
    </View>
  );
};

export default HealthTopElementContainer;

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});
