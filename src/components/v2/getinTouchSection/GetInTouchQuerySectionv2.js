import React, {useEffect, useState} from 'react';
import {TouchableOpacity, View} from 'react-native';
import {dialCall, sendWhatsApp} from './api/getInTouchApicall';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import CustomImage from '../../../common/v2/fields/customImage/CustomImage';
import createStyles from './style';
import getColors from '../../../utilities/Color';
import {useMemo} from 'react';
import {useSelector} from 'react-redux';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import StorageUtils from '../../../utilities/StorageUtils';

const GetinTouchQuerySectionv2 = props => {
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
      default:
        console.warn(`Unsupported type: ${type}`);
    }
  };
  const infoArray = [
    {
      type: 'chat',
      title: 'Chat on WhatsApp',
      imageUrl:
        'https://cdn.policybazaar.ae/pbuae/images/whatsapp-icon-mobile-app.png',
    },
    {
      type: 'call',
      title: 'Call',
      imageUrl:
        'https://cdn.policybazaar.ae/pbuae/images/phone-icon-mobile-app.png',
    },
  ];

  const filteredOptions = Array.isArray(infoArray)
    ? infoArray.filter(item => item.type === 'call' || item.type === 'chat')
    : [];

  return (
    <View style={style.scrolltalk2Section}>
      {filteredOptions.length > 0
        ? filteredOptions.map((info, i) => (
            <View key={i} style={style.container1}>
              <TouchableOpacity
                onPress={() => {
                  if (info.type === 'chat' || info.type === 'call') {
                    connectHandler(info.type, info.number);
                  }
                }}>
                <CustomImage
                  resizeMode="contain"
                  style={{height: 22, width: 22}}
                  source={{uri: info.imageUrl}}
                />
              </TouchableOpacity>
            </View>
          ))
        : null}
    </View>
  );
};

export default React.memo(GetinTouchQuerySectionv2);
