import React, {useRef, useEffect} from 'react';
import {Animated, Image, TouchableOpacity} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import style from './style';
import Strings from '../../../utilities/Strings';
import Icons from '../../../utilities/IconsV2';
import RouteKeys from '../../../utilities/keys/RouteKeys';

const TalkToExpert = ({isScrolling = false}) => {
  const animationValue = useRef(new Animated.Value(175)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const navigator = useNavigation();
  useEffect(() => {
    if (isScrolling) {
      Animated.timing(animationValue, {
        toValue: 56,
        timing: 1500,
        useNativeDriver: false,
      }).start(() => {
        // setState({...state, viewState: false});
      });
      fadeOut();
    } else {
      Animated.timing(animationValue, {
        toValue: 175,
        timing: 1500,
        useNativeDriver: false,
      }).start(() => {
        // setState({...state, viewState: true});
        fadeIn();
      });
    }
  }, [isScrolling]);

  const fadeIn = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };

  const fadeOut = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start();
  };
  const navigateToTalkToExpert = () => {
    navigator.navigate(RouteKeys.TALK_TO_EXPERT);
  };
  return (
    <>
      <Animated.View
        style={[
          style.talkToExpertMainContainer,
          !isScrolling && style.talkToExpertMainContainer2,
          {width: animationValue},
        ]}>
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            justifyContent: 'center',
            alignItems: 'center',
          }}
          onPress={() => {
            navigateToTalkToExpert();
          }}
          activeOpacity={0.95}>
          <>
            <Image
              style={[style.talkToExpertImg]}
              source={Icons.IC_TALK_TO_EXPERT}
            />
            <Animated.Text
              style={[
                style.talkToExpertText,
                {width: !isScrolling ? '65%' : '0%'},
              ]}>
              {Strings.TALK_TO_EXPERT}
            </Animated.Text>
          </>
        </TouchableOpacity>
      </Animated.View>
    </>
  );
};

export default TalkToExpert;
