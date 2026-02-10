import React, {useMemo, useCallback} from 'react';
import {View, Text, Image, Dimensions} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import createStyles from './WhyChooseUsV2StaticStyle';
import Strings from '../../../../../utilities/Strings';

const WhyChooseUsV2Static = props => {
  const style = useMemo(() => createStyles(), []);
  const screenWidth = Dimensions.get('window').width;
  // Calculate available width: screen width - container padding (4% * 2) - list padding (1% * 2)
  const containerPadding = screenWidth * 0.08; // 4% on each side
  const listPadding = screenWidth * 0.02; // 1% on each side
  const availableWidth = screenWidth - containerPadding - listPadding;
  const cardMargin = 4; // margin horizontal on each side (8px total between cards)

  // Calculate widths: smaller cards ~38%, larger cards ~56% (accounting for margins)
  // Total: 38% + 56% = 94%, leaving 6% for spacing
  const smallCardWidth = availableWidth * 0.40 - cardMargin;
  const largeCardWidth = availableWidth * 0.59 - cardMargin;

  // Static data matching the design with variable sizes
  const staticData = [
    {
      id: 1,
      img: 'https://cdn.policybazaar.ae/pbuae/images/group--icon-mobile-app.png',
      text1: 'Compare & Buy',
      text2: 'Compare various insurance policies and shortlist the plan that suits your needs.',
      width: smallCardWidth, // Smaller card (square-like)
      height: 180,
    },
    {
      id: 2,
      img: 'https://cdn.policybazaar.ae/pbuae/images/ach-icon-mobile-app.png',
      text1: 'Best Price Guaranteed',
      text2: 'Buy at the best prices from top-rated insurance companies.',
      width: largeCardWidth, // Larger card (rectangle)
      height: 150,
    },
    {
      id: 3,
      img: 'https://cdn.policybazaar.ae/pbuae/images/choose-icon-mobile-app.png',
      text1: 'Expert Advice',
      text2: 'We offer unbiased guidance to ensure that you choose right insurance plan.',
      width: largeCardWidth, // Larger card (rectangle)
      height: 160,
    },
    {
      id: 4,
      img: 'https://cdn.policybazaar.ae/pbuae/images/mask-group-mobile-app.png',
      text1: '21+ Insurers to Select From',
      text2: 'Providing you with a diverse selection of options for the best coverage tailored to your needs.',
      width: smallCardWidth, // Smaller card (square-like)
      height: 210,
    },
  ];

  const renderFeatureItem = useCallback(
    (item, index) => {
      return (
        <View
          key={`feature-${item.id || index}`}
          style={[
            style.featureContainerWrapper,
            {
              width: item.width,
              height: item.height,
            },
          ]}>
          {/* Gradient border wrapper */}
          <LinearGradient
            colors={['rgba(145, 179, 250, 0.2)', 'rgba(255, 255, 255, 0)']}
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            style={[style.borderGradient, {height: item.height}]}>
            {/* Inner background gradient */}
            <LinearGradient
              colors={['#EEF5FF', '#FFFFFF']}
              start={{x: 0, y: 0}}
              end={{x: 0, y: 1}}
              style={style.featureContainer}>
              <View style={style.contentWrapper}>
                <View style={style.iconWrapper}>
                  <Image
                    resizeMode="contain"
                    style={style.featureIcon}
                    source={{uri: item?.img}}
                  />
                </View>
                <Text style={style.featureTitle} allowFontScaling={false}>
                  {item?.text1}
                </Text>
                <Text style={style.featureDescription} allowFontScaling={false}>
                  {item?.text2}
                </Text>
              </View>
            </LinearGradient>
          </LinearGradient>
        </View>
      );
    },
    [style],
  );

  return (
    <View style={style.container}>
      <View style={style.sectionHeading}>
        <Text style={style.sectionHeadingText}>{Strings.WHY_CHOOSE_US}</Text>
      </View>
      <View style={style.listContainer}>
        {/* First Row: Small card + Large card */}
        <View style={style.row}>
          {renderFeatureItem(staticData[0], 0)}
          {renderFeatureItem(staticData[1], 1)}
        </View>
        {/* Second Row: Large card + Small card */}
        <View style={style.row}>
          {renderFeatureItem(staticData[2], 2)}
          {renderFeatureItem(staticData[3], 3)}
        </View>
      </View>
    </View>
  );
};

export default React.memo(WhyChooseUsV2Static);

