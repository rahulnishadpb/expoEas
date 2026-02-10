import React, {useMemo, useState} from 'react';
import {
  View,
  Text,
  Image,
  ImageBackground,
  Modal,
  TouchableOpacity,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ScrollView} from 'react-native-gesture-handler';
import {AnalyticsManagerV2} from '../../../../config/analytics/AnalyticsManagerV2';
// import style from './style';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

import Strings from '../../../../utilities/Strings';
import Icons from '../../../../utilities/IconsV2';

const OfferModal = ({...props}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  const {
    img = Icons.IC_GURU,
    text1 = Strings.NOON,
    text2 = Strings.SAVE_UPTO_AED,
    text3 = Strings.FIND_ELECTRONICS_BEAUTY,
    text4 = Strings.OFFER_DETAILS,
    text5 = Strings.GET_50_OFF,
    modalHandler = () => {},
  } = props;
  return (
    <Modal
      animationType="fade"
      transparent={true}
      onRequestClose={() => {
        modalHandler();
      }}>
      <ImageBackground
        imageStyle={{opacity: 0.9}}
        blurRadius={1}
        source={Icons.IC_BLUR}
        style={{height: '100%', width: '100%'}}>
        <SafeAreaView style={style.halfmodalMainSection}>
          <TouchableOpacity
            onPress={() => {
              modalHandler();
            }}>
            <Image
              style={style.halfmodalCloseIcon}
              resizeMode="contain"
              source={Icons.IC_CLOSEBLACK}
            />
          </TouchableOpacity>
          <ScrollView
            indicatorStyle={'black'}>
            <View style={{padding: 26}}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginVertical: 10,
                }}>
                <View>
                  <Image
                    resizeMode={'contain'}
                    style={style.offersModalImg}
                    source={{
                      uri: img,
                    }}
                  />
                </View>
                <View>
                  <Text style={style.offersModalText1}>{text1}</Text>
                  <Text style={style.offersModalText2}>{text2}</Text>
                </View>
              </View>
              <View>
                <Text style={style.offersModalText3}>{props.description}</Text>
              </View>

              <View style={{marginBottom: 20}}>
                <View style={{marginBottom: 19}}>
                  <Text style={style.offersModalText4}>{text4}</Text>
                </View>
                {props.details &&
                  props.details.length > 0 &&
                  props.details.map((item, i) => {
                    if (item.type == 'offers_details') {
                      return (
                        item.content &&
                        item.content.length > 0 &&
                        item.content.map((singleContent, i) => {
                          return (
                            <View
                              style={{flexDirection: 'row', marginBottom: 19}}>
                              <Image
                                resizeMode={'contain'}
                                style={{width: 20, height: 20, marginRight: 10}}
                                source={Icons.IC_CHECKMARK_CIRCLE}
                              />
                              <Text style={style.offersModalText5}>
                                {singleContent}
                              </Text>
                            </View>
                          );
                        })
                      );
                    }
                  })}
              </View>

              <View>
                <View style={{marginBottom: 19}}>
                  <Text style={style.offersModalText4}>
                    {Strings.HOW_TO_AVAIL}
                  </Text>
                </View>
                <View style={{marginBottom: 19}}>
                  {props.details &&
                    props.details.length > 0 &&
                    props.details.map((item, i, array) => {
                      if (item.type == 'how_to_avail') {
                        return (
                          item.content &&
                          item.content.length > 0 &&
                          item.content.map((singleContent, i) => {
                            return (
                              <View
                                style={{
                                  flexDirection: 'row',
                                }}>
                                <View
                                  style={{
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                  }}>
                                  <View
                                    style={{
                                      width: 30,
                                      height: 30,
                                      backgroundColor: '#fecece',
                                      justifyContent: 'center',
                                      alignItems: 'center',
                                      borderRadius: 100,
                                    }}>
                                    <Text style={{color: 'red'}}>{i + 1}</Text>
                                  </View>
                                  {array.length > i + 1 && (
                                    <Image
                                      resizeMode={'contain'}
                                      style={style.offersModalLineDown}
                                      source={Icons.IC_LINEDOWN}
                                    />
                                  )}
                                </View>
                                <Text style={style.offersModalText6}>
                                  {singleContent}
                                </Text>
                              </View>
                            );
                          })
                        );
                      }
                    })}
                </View>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </ImageBackground>
    </Modal>
  );
};

const OffersCard = ({
  text1 = Strings.NOON,
  text2 = Strings.SAVE_UPTO,
  text3 = '50',
  img = Icons.IC_GURU,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [isModalVisible, setisModalVisible] = useState(false);
  const modalHandler = () => {
    AnalyticsManagerV2()
      .then(res => {
        res.OfferCard({
          // cardID:'Pass the Card ID ',   //TODO:
          // productID: countryProductId?.value,  //TODO:
        });
      })
      .catch(err => {
        console.log(err, 'err at OffersCard.js');
      });
    setisModalVisible(!isModalVisible);
  };
  return (
    <View>
      <ImageBackground
        style={style.offersCard}
        imageStyle={{tintColor: Colors.GRAY19}}
        source={Icons.IC_OFFERSBACKGROUND}>
        <View>
          <Image
            style={style.offersCardImg}
            resizeMode={'contain'}
            source={{
              uri: img,
            }}
          />
        </View>
        <View style={{alignItems: 'center'}}>
          <Text style={style.offersCardText1}>{text1}</Text>
          <Text style={style.offersCardText2}>{text2}</Text>
          <Text style={style.offersCardText3}>
            {Strings.AED} {text3}
          </Text>
          <Text
            onPress={() => {
              modalHandler();
            }}
            style={style.offersCardText4}>
            {Strings.MORE}
          </Text>
        </View>
      </ImageBackground>
      {isModalVisible && (
        <OfferModal
          {...{
            text1: text1,
            text2: `${text2} AED ${text3}`,
            // text3 : 'AED 50',
            img,
            ...props,
          }}
          modalHandler={modalHandler}
        />
      )}
    </View>
  );
};

export default OffersCard;
