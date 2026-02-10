import React from 'react';
import {Text, View} from 'react-native';
import Strings from '../../../../utilities/Strings';

const NotificationView = React.memo(({style}) => (
  <View style={style.noteContainer}>
    <Text style={style.noteText}>
      <Text style={style.bold}>{Strings.NOTE}</Text> {Strings.YOURE_NOT_CURRENTLY_ELIGIBLE}
      for the <Text style={style.bold}>{Strings.EXCESS_WAIVER}.</Text> {Strings.ONCE_YOUR_CAR_IS_REPAIRED}
    </Text>
  </View>
));

export default NotificationView;

