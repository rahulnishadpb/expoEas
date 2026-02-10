import React, {useMemo} from 'react';
import {View, Text} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {useSelector} from 'react-redux';
import createStyles from './style';

const DropdownCard = ({
  text = 'Self Only',
  text2 = null,
  isActive = false,
  iconUrl = null,
  isDropDwonCard = false,
}) => {
  const style = useMemo(() => createStyles(), []);
  let activeCardCss = isDropDwonCard
    ? style.dropDownOptionCardActive
    : style.optionCardActive;
  let cardCss = isDropDwonCard ? style.dropDownOptionCard : style.optionCard;
  return (
    <View style={[isActive ? activeCardCss : cardCss, style.boxBottomShadow]}>
      {iconUrl && iconUrl.includes('svg') && (
        <SvgUri {...style.countryFlagLogo} uri={iconUrl} />
      )}
      <Text
        numberOfLines={1}
        style={isActive ? style.optionCardTextActive : style.optionCardText}>
        {text}
      </Text>
      {text2 && (
        <Text
          numberOfLines={1}
          style={
            isActive ? style.optionCardText2Active : style.optionCardText2
          }>
          {text2}
        </Text>
      )}
    </View>
  );
};

export default DropdownCard;
