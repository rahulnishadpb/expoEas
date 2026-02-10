import {
  Image,
  Linking,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import Icons from '../../../../utilities/IconsV2';
import LinearGradient from 'react-native-linear-gradient';
import Strings from '../../../../utilities/Strings';
import {SvgUri} from 'react-native-svg';
import createStyles from './style';
import {useSelector} from 'react-redux';

const CarBanner = ({pbAdvantageUrl}) => {
  const style = useMemo(() => createStyles(), []);
  const [isViewMore, setIsViewMore] = useState(null);

  return (
    <TouchableOpacity
      onPress={() => {
        Linking.openURL(pbAdvantageUrl);
      }}
      style={{marginTop: 5}}>
      <View style={style.newlySection}>
        <SvgUri style={style.img} uri={Icons.IC_OFFER_BG} />
        <View style={style.newlyTextSection}>
          <Text style={style.newText}>{Strings.NEWLY_LAUNCHED}</Text>
        </View>
      </View>
      <LinearGradient
        colors={['#ECF3FE', '#fff']}
        start={{x: 0, y: 0}}
        end={{x: 0, y: 0.6}}
        style={style.bannerContainer}>
        <View style={style.container}>
          <Image
            source={{
              uri: Icons.IC_PB_ADVANTAGE_LOGO,
            }}
            style={style.img1}
          />
          <Text style={style.textbold}>{Strings.GET_MORE_WITH}</Text>
          <Text style={style.textbold1}>{Strings.CAR_INSURANCE}</Text>
          <View style={style.textRowSection}>
            <Image
              style={style.imgCircle}
              source={{
                uri: Icons.IC_BANNER_CIRCLE,
              }}
            />
            <Text style={style.carText}>{Strings.CAR_WASHES}</Text>
          </View>

          <View style={style.textRowSection}>
            <Image
              style={style.imgCircle}
              source={{
                uri: Icons.IC_BANNER_CIRCLE,
              }}
            />
            <Text style={style.carText}>{Strings.OFF_CAR}</Text>
          </View>
        </View>
        <TouchableOpacity
          style={style.bottomContainer1}
          onPress={() => {
            setIsViewMore(true);
          }}>
          <Text style={style.bottomText}>{Strings.VIEW_MORE} </Text>
          <Image
            resizeMode="contain"
            style={style.chevronImg}
            source={{
              uri: Icons.IC_RIGHT_BLUE_CHEVRON,
            }}
          />
        </TouchableOpacity>
      </LinearGradient>

      {isViewMore && (
        <Modal
          animationType="fade"
          transparent={true}
          visible={isViewMore}
          onRequestClose={() => {
            setIsViewMore(null);
          }}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <TouchableOpacity
              onPress={() => {
                setIsViewMore(null);
              }}>
              <Image
                style={style.halfmodalCloseIcon}
                resizeMode="contain"
                source={Icons.IC_CLOSEBLACK}
              />
            </TouchableOpacity>

            <LinearGradient
              colors={['#ECF3FE', '#fff']}
              start={{x: 0, y: 0}}
              end={{x: 0, y: 0.6}}
              style={style.bannerContainer1}>
              <View style={style.container}>
                <Image
                  source={{
                    uri: Icons.IC_PB_ADVANTAGE_LOGO,
                  }}
                  style={style.img1}
                />
                <Text style={style.textbold}>{Strings.GET_MORE_WITH} </Text>
                <Text style={style.textbold1}>{Strings.CAR_INSURANCE}</Text>
                <View style={style.textRowSection}>
                  <Image
                    style={style.imgCircle}
                    source={{
                      uri: Icons.IC_BANNER_CIRCLE,
                    }}
                  />
                  <Text style={style.carText}>{Strings.CAR_WASHES}</Text>
                </View>

                <View style={style.textRowSection}>
                  <Image
                    style={style.imgCircle}
                    source={{
                      uri: Icons.IC_BANNER_CIRCLE,
                    }}
                  />
                  <Text style={style.carText}>{Strings.OFF_CAR}</Text>
                </View>
                <View style={style.textRowSection}>
                  <Image
                    style={style.imgCircle}
                    source={{
                      uri: Icons.IC_BANNER_CIRCLE,
                    }}
                  />
                  <Text style={style.carText}>{Strings.CAR_SERVICING}</Text>
                </View>
                <View style={style.textRowSection}>
                  <Image
                    style={style.imgCircle}
                    source={{
                      uri: Icons.IC_BANNER_CIRCLE,
                    }}
                  />
                  <Text style={style.carText}>
                    {Strings.IN_DISCOUNT_VOUCHERS}
                  </Text>
                </View>
                <View style={style.bottomRow}>
                  <Text style={style.driveText}>
                    {Strings.DRIVE_WORRY_FREE}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </SafeAreaView>
        </Modal>
      )}
    </TouchableOpacity>
  );
};
export default CarBanner;
