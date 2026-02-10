import React, {useMemo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import LinearGradientView from '../../../common/LinearGradientView';
import {getProductGradient} from '../../../utilities/GradientColors';
import CustomImage from '../../../common/v2/fields/customImage/CustomImage';
import getColors from '../../../utilities/Color';
import createStyles from './RecentSearchCardStyle';

const RecentSearchCard = ({item, onPress}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);

  const categoryTag = getProductGradient(
    item?.productName || '',
    item?.text || '',
  );
  const formatDate = dateString => {
    if (!dateString) {
      return '';
    }
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch (e) {
      return dateString;
    }
  };

  const dateText = formatDate(
    item?.bookedOn || item?.visitedOn || item?.date || '',
  );
  const mainText = item?.text || '';
  const subtitle =
    item?.subText || item?.productName || item?.supplierName || '';

  return (
    <View style={style.cardWrapper}>
      <LinearGradientView colors={categoryTag.colors} style={style.categoryTag}>
        <Text style={style.categoryTagText}>{categoryTag.label}</Text>
      </LinearGradientView>
      <TouchableOpacity onPress={onPress} style={style.cardContainer}>
        <Text style={style.mainText} numberOfLines={2}>
          {mainText}
        </Text>
        {subtitle ? (
          <Text style={style.subtitleText} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
        <Text style={style.dateText}>{dateText}</Text>
        <View style={style.chevronContainer}>
          <CustomImage
            style={style.chevronIcon}
            source={{
              uri: 'https://cdn.policybazaar.ae/pbuae/images/arrow-forward-outline-mobile-app.svg',
            }}
            fill={Colors.IC_BLUE}
          />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default React.memo(RecentSearchCard);
