import React from 'react';
import {View, Text} from 'react-native';
import createStyles from '../style';
import Strings from '../../../../utilities/Strings';

const ErrorState = () => {
  const style = createStyles();

  return (
    <View style={{marginTop: '50%', alignItems: 'center'}}>
      <Text style={style.errMsg}>{Strings.SOMETHING_WENT_WRONG}</Text>
      <Text style={style.errMsg}>
        {Strings.PLEASE_TRY_AGAIN_AFTER_SOMETIME}
      </Text>
    </View>
  );
};

export default ErrorState;
