import {View, Text, TouchableOpacity} from 'react-native';
import React, { useMemo } from 'react';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';

const CompareFloatingButton = ({comparsionDetailsPopupHandler, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <TouchableOpacity
      onPress={() => comparsionDetailsPopupHandler()}
      style={style.floatingCompareContainer}>
      <Text style={style.floatingInnerText}>{Strings.COMPARE_PLANS}</Text>
      <View style={style.floatingTopChevron}>
        <Text style={style.chevronUpText}>⌃</Text>
      </View>
    </TouchableOpacity>
  );
};

export default CompareFloatingButton;
