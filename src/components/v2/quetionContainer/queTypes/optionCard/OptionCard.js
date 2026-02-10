import React from 'react';
import {View, Text} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import createStyles from './style';

const OptionCard = ({
  text = 'Self Only',
  isActive = false,
  iconUrl = null,
  isDropDwonCard = false,
  textCenter = false,
}) => {
  const style = useMemo(() => createStyles(), []);
  let activeCardCss = isDropDwonCard
    ? style.dropDownOptionCardActive
    : style.optionCardActive;
  let cardCss = isDropDwonCard ? style.dropDownOptionCard : style.optionCard;
  return (
    <View style={[isActive ? activeCardCss : cardCss, style.boxBottomShadow]}>
      {iconUrl && iconUrl?.includes('svg') && (
        <SvgUri {...style.countryFlagLogo} uri={iconUrl} />
      )}
      <Text
        style={
          isActive
            ? textCenter
              ? style.optionCardTextActiveCentered
              : style.optionCardTextActive
            : textCenter
              ? style.optionCardTextCentered
              : style.optionCardText
        }>
        {text}
      </Text>
    </View>
  );
};

export default React.memo(OptionCard);
