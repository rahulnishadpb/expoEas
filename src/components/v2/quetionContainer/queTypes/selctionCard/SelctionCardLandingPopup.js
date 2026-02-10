import React, {useMemo} from 'react';
import {View, Text, Image} from 'react-native';
import {SvgUri} from 'react-native-svg';
import createStyles from './style';
import {useSelector} from 'react-redux';
import getColors from '../../../../../utilities/Color';

const SelctionCardLandingPopup = ({
  text = 'Self Only',
  isActive = false,
  iconUrl = null,
  isDropDwonCard = false,
  textCenter = false,
  isError = false,
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  let activeCardCss = style.optionCardActive2;
  let cardCss = style.optionCard2;
  let errorCardCss = style.errorCard;

  return (
    <View style={[isError ? errorCardCss : isActive ? activeCardCss : cardCss]}>
      {(text == 'Male' || text == 'Female' || !!iconUrl) && (
        <View style={style.screenContainer}>
          {text == 'Male' || text == 'Female' ? (
            <Image
              resizeMode="contain"
              style={style.logo2}
              source={{
                uri:
                  text == 'Male'
                    ? 'https://cdn.policybazaar.ae/pbuae/images/man-mobile-app.png'
                    : 'https://cdn.policybazaar.ae/pbuae/images/woman-mobile-app.png',
              }}
            />
          ) : (
            iconUrl &&
            (iconUrl.includes('svg') ? (
              <SvgUri style={style.logo2} uri={iconUrl} />
            ) : (
              <Image
                resizeMode="contain"
                style={style.logo2}
                source={{
                  uri: iconUrl,
                }}
              />
            ))
          )}
        </View>
      )}
      <View>
        <Text
          style={[
            textCenter
              ? style.optionCardTextActiveCentered2
              : style.optionCardTextActive2,
            {fontSize: 15},
            isActive && {color: 'white'},
          ]}>
          {text}
        </Text>
      </View>
    </View>
  );
};

export default React.memo(SelctionCardLandingPopup);
