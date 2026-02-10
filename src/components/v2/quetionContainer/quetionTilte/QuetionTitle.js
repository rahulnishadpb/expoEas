import React, { useEffect, useMemo, useState } from 'react';
import { View, Text } from 'react-native';
import { JourneyTitle } from '../../../../utilities/Constants';
import { useSelector } from 'react-redux';
import createStyles from './style';
import StorageKeys from '../../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../../utilities/StorageUtils';

const QuetionTitle = () => {
  const style = useMemo(() => createStyles(), []);
  const [title, settitle] = useState('Car Insurance')
  useEffect(() => {
    const pid = StorageUtils.getDataFromStorage(StorageKeys.COUNTRYPRODUCT_ID);
    settitle(JourneyTitle[pid]);
  }, [])
  
 
  return (
    <View>
      <Text style={style.titleMainContainer}>{title}</Text>
    </View>
  )
}

export default QuetionTitle