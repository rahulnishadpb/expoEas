import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
} from 'react-native';
import {dialCall, sendMail, sendWhatsApp} from './api/getInTouchApicall';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import {useMemo} from 'react';
import createStyles from './style';
import getColors from '../../../utilities/Color';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';
import StorageUtils from '../../../utilities/StorageUtils';

const GetinTouchSection = props => {
  const {label, text} = props.footerInfo;
  const [token, setToken] = useState(null);
  const navigator = useNavigation();
  const style = useMemo(() => createStyles(), []);
  const isFocused = useIsFocused();
  const Color = getColors();
  useEffect(() => {
    if (isFocused) {
      (() => {
        try {
          let userCredential = StorageUtils.getDataFromStorage(
            StorageKeys.USER_CREDENTIAL,
          );
          if (userCredential) {
            setToken(userCredential?.token);
          } else {
            throw new Error();
          }
        } catch (error) {
          console.warn(error);
          alert('No Token Found. Please Login again Or Try After SomeTime');
        }
      })();
    }
  }, [isFocused]);

  const connectHandler = (
    type,
    msg,
    subject,
    number,
    email,
    description = null,
  ) => {
    switch (type) {
      case 'email':
        sendMail(email, subject, description);
        break;
      case 'call':
        AnalyticsManagerV2().then(res => {
          res.CallExpert({
            location: 'Home',
          });
        });
        dialCall(number);
        break;
      case 'chat':
        AnalyticsManagerV2().then(res => {
          res.ChatExpert({
            location: 'Home',
          });
        });
        sendWhatsApp(msg, number);
        break;
    }
  };

  return (
    <View style={style.getInTouchMainContainer}>
      <ImageBackground
        style={style.backImg}
        resizeMode="cover"
        imageStyle={{tintColor: Color.BG_LIGHT}}
        source={{uri: props.footerInfo.backgroundImageUrl}}>
        <View>
          <Text numberOfLines={3} ellipsizeMode="tail" style={style.getInText}>
            {label}!
          </Text>
        </View>
        <View>
          <Text style={style.text1}>{text}</Text>
        </View>

        {props.footerInfo.content &&
          props.footerInfo.content.map((info, i) => {
            if (info.type == 'working_time') {
              return (
                <View key={info.type + i} style={style.section}>
                  <View>
                    <Text style={style.text1}>{info.title}</Text>
                  </View>
                </View>
              );
            }
            return (
              <TouchableOpacity
                key={info.type + i}
                disabled={info.type == 'query'}
                onPress={() => {
                  connectHandler(
                    info.type,
                    info.message || ' ',
                    info.subject || '',
                    info.number,
                    info.emailId,
                    info.description || ' ',
                  );
                }}>
                <View style={style.section}>
                  <View>
                    <Image
                      style={
                        info.type == 'query' ? style.secImgQuery : style.secImg
                      }
                      source={{uri: info.imageUrl}}
                    />
                  </View>
                  <View>
                    <Text style={style.text2}>{info.title}</Text>
                    <Text
                      onPress={() => {
                        info.type == 'query'
                          ? navigator.navigate(RouteKeys.RAISE_QUERY)
                          : null;
                      }}
                      style={info.type == 'query' ? style.text4 : style.text3}>
                      {info.text || info.linkText}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
      </ImageBackground>
    </View>
  );
};

export default React.memo(GetinTouchSection);
