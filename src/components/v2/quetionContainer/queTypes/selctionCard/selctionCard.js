import React, {useMemo} from 'react';
import {View, Text, Image} from 'react-native';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';

const OptionCard = ({
  text = 'Self Only',
  isActive = false,
  iconUrl = null,
  isDropDwonCard = false,
  textCenter = false,
  isError = false,
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  let activeCardCss = style.optionCardActive;
  let cardCss = style.optionCard;
  let errorCardCss = style.errorCard;
  return (
    <View
      style={[
        isError ? errorCardCss : isActive ? activeCardCss : cardCss,
        style.boxBottomShadow,
      ]}>
      {iconUrl && iconUrl.includes('png') && (
        <Image
          resizeMode="contain"
          style={style.countryFlagLogo}
          source={{
            uri:
              text == 'Male'
                ? 'https://cdn.policybazaar.ae/pbuae/images/man-mobile-app.png'
                : 'https://cdn.policybazaar.ae/pbuae/images/woman-mobile-app.png',
          }}
        />
      )}
      <Text
        style={
          textCenter
            ? style.optionCardTextActiveCentered
            : style.optionCardTextActive
        }>
        {text}
      </Text>
      {
        <View
          style={[
            style.checkmarkContainer,
            {
              backgroundColor: isActive ? Colors.GREEN : Colors.GRAY_LINE1,
            },
          ]}>
          {isActive && (
            <View>
              <Text style={style.checkmark}>✓</Text>
            </View>
          )}
        </View>
      }
    </View>
  );
};

export default React.memo(OptionCard);
