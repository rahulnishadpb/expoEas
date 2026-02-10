import {View, Text, Image} from 'react-native';
import React, {useMemo} from 'react';
import Strings from '../../../utilities/Strings';
import createStyles from './style';

const NoDataFound = ({text = Strings.TRY_AGAIN_LATER}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={style.noQuotesContainer}>
      <Image
        style={style.noDataImage}
        resizeMode="contain"
        source={{
          uri: 'https://cdn.policybazaar.ae/pbuae/images/objects.png',
        }}
      />
      <Text style={style.noQuotesText}>{text}</Text>
    </View>
  );
};

export default NoDataFound;
