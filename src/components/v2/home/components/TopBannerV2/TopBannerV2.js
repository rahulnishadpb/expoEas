import React, {useMemo, useState, useEffect, useCallback} from 'react';
import {View, Dimensions, Image, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import Carousel from '../../../../../common/Carousel';
import {AnalyticsManagerV2} from '../../../../../config/analytics/AnalyticsManagerV2';
import UrlBuilder from '../../../../../api/UrlBuilder';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';
import URLUtils from '../../../../../utilities/URLUtils';
import AppNav from '../../../../../config/AppNav';
import RouteKeys from '../../../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../../../utilities/StorageUtils';
import createStyles from './TopBannerV2Style';

const TopBannerV2 = props => {
  const {content, cardTypehandler} = props;
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const width = Dimensions.get('window').width;
  const [activeIndex, setActiveIndex] = useState(0);
  const [carouselHeight, setCarouselHeight] = useState(160);

  const carouselWidth = width - 32; // 16px margin on each side

  useEffect(() => {
    if (content && content.length > 0 && content[0]?.imageUrl) {
      Image.getSize(
        content[0].imageUrl,
        (imageWidth, imageHeight) => {
          const aspectRatio = imageWidth / imageHeight;
          const calculatedHeight = Math.round(carouselWidth / aspectRatio);
          setCarouselHeight(calculatedHeight);
        },
        error => {
          console.warn('Error getting image size:', error);
          setCarouselHeight(160);
        },
      );
    }
  }, [content, carouselWidth]);

  const onBannerPress = useCallback(
    async card => {
      try {
        if (card.next.type === 'REDIRECT') {
          let url = card.next.config.rediectUrl;
          if (url.includes('?')) {
            url = `${url}&ismobileapp=true`;
          } else {
            let urlBuilder = new UrlBuilder(url);
            urlBuilder.addQueryParam('ismobileapp', 'true');
            url = urlBuilder.build();
          }
          navigator.navigate(RouteKeys.WEBVIEW, {url: url});
        } else {
          StorageUtils.saveDataToStorage(
            StorageKeys.COUNTRYPRODUCT_ID,
            card.next.headers.countryProductID,
          );
          await URLUtils.validateDeepLinkingRedirection(
            navigator,
            AppNav,
            card.next.config.rediectUrl,
          );
        }

        AnalyticsManagerV2()
          .then(res => {
            res.HomeScreenBanner1Click({
              utm_source: 'NA',
              utm_medium: 'NA',
              utm_campaign: 'NA',
            });
          })
          .catch(err => {
            console.log(
              err,
              'err at HomeScreenBanner1Click in TopBannerV2.js',
            );
          });
      } catch (error) {
        console.warn(error);
      }
    },
    [navigator],
  );

  const renderBannerItem = useCallback(
    ({item, index}) => {
      return (
        <TouchableOpacity
          onPress={() => {
            cardTypehandler(item);
            onBannerPress(item);
          }}
          key={index}
          activeOpacity={0.9}>
          <Image
            resizeMode="cover"
            style={style.bannerImage}
            source={{uri: item?.imageUrl}}
          />
        </TouchableOpacity>
      );
    },
    [cardTypehandler, onBannerPress, style],
  );

  if (!content || content.length === 0) {
    return null;
  }

  return (
    <View style={style.container}>
      <Carousel
        loop
        width={carouselWidth}
        height={carouselHeight}
        autoPlay={true}
        data={content}
        style={style.carouselContainer}
        scrollAnimationDuration={1000}
        autoPlayInterval={3000}
        onSnapToItem={index => setActiveIndex(index)}
        renderItem={renderBannerItem}
      />
      <View style={style.dotContainer}>
        {content.map((item, index) => (
          <View
            key={index}
            style={activeIndex === index ? style.activeDot : style.inActiveDot}
          />
        ))}
      </View>
    </View>
  );
};

export default React.memo(TopBannerV2);

