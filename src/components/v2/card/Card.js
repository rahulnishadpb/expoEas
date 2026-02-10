import React, {useMemo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

import CustomImage from '../../../common/v2/fields/customImage/CustomImage';
import createStyles from './style';
import {useSelector} from 'react-redux';

const Card = ({
  getValue = value => value,
  onPress = () => {},
  selectableCard = false,
  isSelected = false,
  fullShadow = false,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const {imageUrl, darkImageUrl, cardTitle, CardText} = props.cardInfo;
  return (
    <TouchableOpacity
      onPress={() => {
        if (cardTitle !== '') {
          onPress(props.cardInfo);
          getValue({pbProductId: props.cardInfo.pbProductId});
        }
      }}>
      <View style={{}}>
        <View style={[isSelected ? style.selectedCard : style.Card]}>
          {!selectableCard ? (
            <View>
              <View
                style={
                  fullShadow ? style.cardFullShadow : style.cardShadow
                }></View>
              <View
                style={
                  cardTitle === '' ? style.cardSection1 : style.cardSection
                }>
                <CustomImage
                  resizeMode="contain"
                  style={fullShadow ? style.cardFullImg : style.cardImg}
                  width={fullShadow ? 50 : 60}
                  height={fullShadow ? 35 : 40}
                  source={{
                    uri: imageUrl,
                  }}
                />
              </View>
              <View
                style={
                  fullShadow ? style.cardSection2Full : style.cardSection2
                }>
                <Text style={style.heading1}>{cardTitle}</Text>
                <Text
                  style={cardTitle === '' ? style.heading21 : style.heading2}>
                  {CardText}
                </Text>
              </View>
            </View>
          ) : (
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              <View style={style.cardSection1}>
                <CustomImage
                  resizeMode="contain"
                  style={style.cardImg}
                  width={fullShadow ? 50 : 60}
                  height={fullShadow ? 35 : 40}
                  source={{
                    uri: imageUrl,
                  }}
                />
              </View>
              <View style={style.cardSection2_1}>
                <Text
                  style={
                    isSelected ? style.seclectedheading1_1 : style.heading1_1
                  }>
                  {cardTitle}
                </Text>
                <Text
                  style={isSelected ? style.selectedheading3 : style.heading3}>
                  {CardText}
                </Text>
              </View>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default Card;
