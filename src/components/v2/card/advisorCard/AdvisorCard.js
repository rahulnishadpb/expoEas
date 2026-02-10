import React, {useMemo, useCallback} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Strings from '../../../../utilities/Strings';
import DateTimeUtils, {TIME_FORMAT15} from '../../../../utilities/DateTimeUtils';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import Icons from '../../../../utilities/IconsV2';

// Row accent colors matching AdvisorDetails
const ROW_ACCENT_COLORS = ['#4F46E5', '#0EA5E9', '#10B981', '#F59E0B', '#EC4899'];

// Memoized badge component for call/chat indicator
const TypeBadge = React.memo(({icon, text, tintColor, style}) => (
  <View style={style.typeBadge}>
    <Image style={[style.typeIcon, {tintColor}]} source={{uri: icon}} />
    <Text style={style.typeText}>{text}</Text>
  </View>
));

const AdvisorCard = ({item, index, productName, onPress, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  const handlePress = useCallback(() => {
    if (onPress) {
      onPress({item, productName});
    }
  }, [item, productName, props]);

  const formattedDate = useMemo(() => {
    return item.date ? DateTimeUtils.formatTime(item.date, TIME_FORMAT15) : null;
  }, [item.date]);

  const accentColor = ROW_ACCENT_COLORS[(index - 1) % ROW_ACCENT_COLORS.length];

  return (
    <TouchableOpacity
      style={style.cardContainer}
      onPress={handlePress}
      activeOpacity={0.7}>
      {/* Index Badge with accent */}
      <View style={[style.indexBadge, {backgroundColor: `${accentColor}12`, borderColor: `${accentColor}30`}]}>
        <Text style={[style.indexText, {color: accentColor}]}>{index}</Text>
      </View>

      {/* Main Content */}
      <View style={style.contentSection}>
        {/* Agent Info */}
        <View style={style.agentSection}>
          <Text style={style.agentName} numberOfLines={1}>{item.agentName || '-'}</Text>
          {formattedDate && <Text style={style.dateText}>{formattedDate}</Text>}
        </View>

        {/* Product & Type */}
        <View style={style.productSection}>
          <Text style={style.productName} numberOfLines={1}>{item.productName || '-'}</Text>
          <TypeBadge
            icon={item?.isCall ? Icons.IC_PHONE : Icons.IC_MESSAGE}
            text={item?.isCall ? Strings.CALL : Strings.CHAT}
            tintColor={Colors.BLUE_D1}
            style={style}
          />
        </View>
      </View>

      {/* Chevron */}
      <View style={style.chevronContainer}>
        <Text style={style.chevronIcon}>›</Text>
      </View>
    </TouchableOpacity>
  );
};

export default React.memo(AdvisorCard);
