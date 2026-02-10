import {View, Text, Image} from 'react-native';
import React, {useMemo} from 'react';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import getColors from '../../../../utilities/Color';
import FastImage from '@d11/react-native-fast-image';
const NoQuotesCard = () => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  return (
    <View style={{backgroundColor: Colors.WHITE, flex: 1}}>
      <View style={style.noQuotesContainer}>
        <FastImage
          style={{height: 250, width: 250}}
          source={{
            uri: 'https://cdn.policybazaar.ae/pbuae/images/no-data-found-img-mobile-app-(1).gif',
          }}
          resizeMode={FastImage.resizeMode.contain}
        />
        <Text style={style.noQuotesText}>
          {Strings.NO_RESULTS_MATCHING_YOUR_SEARCH}
        </Text>
        <Text style={style.noQuotesText1}>
          {Strings.MODIFY_FILTERS_TO_GET_RESULTS}
        </Text>
      </View>
    </View>
  );
};

export default NoQuotesCard;
