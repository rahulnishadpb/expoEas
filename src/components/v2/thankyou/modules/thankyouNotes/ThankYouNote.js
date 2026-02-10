import React, {useMemo} from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import Strings from '../../../../../utilities/Strings';
import {useSelector} from 'react-redux';
import Icons from '../../../../../utilities/IconsV2';
import createStyles from './ThankYouNoteStyle';
import {ThankYouNotejson} from './ThankYouNotejson';
import GetInTouchQuerySection from '../../../getinTouchSection/GetInTouchQuerySection';
import {useNavigation} from '@react-navigation/native';
import RouteKeys from '../../../../../utilities/keys/RouteKeys';

const ThankYouNote = () => {
  const style = useMemo(() => createStyles(), []);
  const navigator = useNavigation();
  const thankYouData = ThankYouNotejson();

  const renderDescription = () => {
    return thankYouData?.msg?.map((item, index) => {
      return (
        <View key={index} style={style.descriptionRow}>
          <Image
            source={{uri: item.logo}}
            style={style.iconImage}
            resizeMode="contain"
          />
          {typeof item?.description === 'string' ? (
            <Text style={style.thankYouMessage}>{item?.description}</Text>
          ) : <Text style={style.thankYouMessage}>{item?.description}</Text>}
        </View>
      );
    });
  };
  return (
    <View style={style.screen}>
      <View style={style.nextStepsSection}>
        <View style={style.imageContainer}>
          <Image
            style={style.icons2}
            resizeMode="contain"
            source={{uri: Icons.IC_ARROWN}}
          />
          <Text style={style.text2}>{Strings.NEXT_STEPS}</Text>
        </View>
      </View>
      <View style={style.textContainer}>{renderDescription()}</View>
      <View style={style.bottomContact}>
        <Text style={style.getText}>{Strings.GET_IN} :</Text>
        <View style={{width: '60%', marginTop: 8}}>
          <GetInTouchQuerySection />
          <TouchableOpacity
            onPress={() => {
              navigator.navigate(RouteKeys.RAISE_QUERY);
            }}
            style={style.raiseaQueryContainer}>
            <Image
              source={{
                uri: 'https://cdn.policybazaar.ae/pbuae/images/ques-mobile-app.png',
              }}
              style={style.iconImage}
              resizeMode="contain"
            />
            <Text style={style.raiseaQueryText}>{Strings.RAISE_QUERY}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};
export default ThankYouNote;
