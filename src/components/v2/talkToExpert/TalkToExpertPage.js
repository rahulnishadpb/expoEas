import React, {useState, useEffect, useCallback} from 'react';
import {View, Text, Image, TouchableOpacity, BackHandler, ScrollView, useWindowDimensions} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {SvgUri} from 'react-native-svg';
import HeaderBackAndTitle from '../header/HeaderBackAndTitle';
import LoginRequiredPopup from '../login/LoginRequiredPopup';
import Strings from '../../../utilities/Strings';
import IconsV2 from '../../../utilities/IconsV2';
import {dialCall, sendWhatsApp} from '../getinTouchSection/api/getInTouchApicall';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import style from './style';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';

const VALID_TYPES = ['chat', 'call', 'query'];
const CONNECT_TEXT = {
  chat: 'Start a conversation now!',
  call: 'Connect on call to talk!',
};
const SMALL_SCREEN_WIDTH = 375;

// Memoized ConnectCard component
const ConnectCard = React.memo(({icon, text1, text2, isSmallScreen}) => (
  <View style={style.cardContainer}>
    <View style={style.cardContent}>
      <Image style={isSmallScreen ? style.cardIconSmall : style.cardIcon} source={{uri: icon}} />
      <View style={style.cardTextContainer}>
        <Text style={isSmallScreen ? style.cardTitleSmall : style.cardTitle}>{text1}</Text>
        <Text style={isSmallScreen ? style.cardSubtitleSmall : style.cardSubtitle} numberOfLines={2}>{text2}</Text>
      </View>
    </View>
  </View>
));

const TalkToExpertPage = ({navigation}) => {
  const [content, setContent] = useState([]);
  const [showLoginPopup, setShowLoginPopup] = useState(false);
  const {width} = useWindowDimensions();
  const isSmallScreen = width < SMALL_SCREEN_WIDTH;

  // Initialize data & analytics
  useEffect(() => {
    const homeJsonData = StorageUtils.getDataFromStorage(StorageKeys.HOMEJSON_DATA);
    if (homeJsonData?.footer?.content?.length > 0) {
      const filtered = homeJsonData.footer.content.filter(item => VALID_TYPES.includes(item.type));
      // Swap first two elements
      if (filtered.length >= 2) {
        [filtered[0], filtered[1]] = [filtered[1], filtered[0]];
      }
      setContent(filtered);
    }

    const countryProductId = StorageUtils.getDataFromStorage(StorageKeys.COUNTRYPRODUCT_ID);
    if (countryProductId) {
      AnalyticsManagerV2()
        .then(res => res.TalkToExpert({productID: countryProductId}))
        .catch(console.error);
    }
  }, []);

  // Back handler
  useEffect(() => {
    const onBackPress = () => {
      if (!navigation.isFocused()) return false;
      navigation.goBack();
      return true;
    };
    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => subscription.remove();
  }, [navigation]);

  const handleConnect = useCallback(({type, msg, number}) => {
    const trackEvent = type === 'call' ? 'CallExpert' : 'ChatExpert';
    AnalyticsManagerV2()
      .then(res => res[trackEvent]({location: 'Talk to Expert'}))
      .catch(console.error);

    type === 'call' ? dialCall(number) : sendWhatsApp(msg, number);
  }, []);

  const handleRaiseQuery = useCallback(() => {
    const userCredential = StorageUtils.getDataFromStorage(StorageKeys.USER_CREDENTIAL);
    if (!userCredential) {
      setShowLoginPopup(true);
      return;
    }
    navigation.navigate(RouteKeys.RAISE_QUERY);
  }, [navigation]);

  const closeLoginPopup = useCallback(() => setShowLoginPopup(false), []);

  const onBackPress = useCallback(() => {
    navigation.goBack();
  }, [navigation]);


  return (
    <SafeAreaView style={style.safeArea}>
      <HeaderBackAndTitle title={Strings.TALK_TO_EXPERT} onBackPress={onBackPress} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={style.scrollContent}>
        <View style={style.talkToExpertPageSubContainer}>
          <View style={style.connectToUsContainer}>
            <SvgUri width={120} height={120} uri={IconsV2.IC_CONNECT_US} />
            <View style={style.talkToExpertPageTextContainer}>
              <Text style={isSmallScreen ? style.talkToExpertPageText2Small : style.talkToExpertPageText2}>
                <Text style={isSmallScreen ? style.talkToExpertPageText1Small : style.talkToExpertPageText1}>
                  {Strings.OUR_EXPERTS}
                </Text>
                {Strings.ARE_ALWAYS_AVAILABLE}
              </Text>
              <View style={style.gradientBox}>
                <Text style={style.text}>{Strings.CONNECT_US_NUMBER}</Text>
                <Text style={style.workingHour}>{Strings.WORKING_HOUR}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={style.contentContainer}>
          {content.map((item, index) => {
            if (item.type === 'query') {
              return (
                <View key={`query-${index}`} style={style.section}>
                  <Text style={style.heading2}>
                    {item.title}
                    <Text onPress={handleRaiseQuery} style={style.text4}>{item.linkText}</Text>
                  </Text>
                </View>
              );
            }
            return (
              <TouchableOpacity
                key={`${item.type}-${index}`}
                onPress={() => handleConnect({
                  type: item.type,
                  msg: item.message || 'Hi there! How can I help you today?',
                  number: item.number,
                })}
                activeOpacity={0.7}>
                <View style={style.contentCardContainer}>
                  <ConnectCard
                    text1={item.title}
                    text2={CONNECT_TEXT[item.type] || item.text}
                    icon={item.imageUrl}
                    isSmallScreen={isSmallScreen}
                  />
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
      {showLoginPopup && (
        <LoginRequiredPopup
          visible={showLoginPopup}
          text2={'Close'}
          onClose={closeLoginPopup}
        />
      )}
    </SafeAreaView>
  );
};

export default TalkToExpertPage;
