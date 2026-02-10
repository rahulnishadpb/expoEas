import React, {useMemo} from 'react';
import {View, Text, Platform} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import createStyles from './style';
import Strings from '../../../utilities/Strings';
import SignupForm from './SignupForm';
import {KeyboardAwareScrollView} from 'react-native-keyboard-controller';

const SignUpv2 = ({route}) => {
  const style = useMemo(() => createStyles(), []);

  return (
    <View style={style.signupContainer}>
      <SafeAreaView style={style.signupContainer1}>
        <View style={style.titleSection}>
          <Text style={style.titleText}>{Strings.WELCOME_PB}</Text>
        </View>
        <View style={style.secondContainer}>
          <Text style={style.secondTitleText}>{Strings.TELL_US_MORE}</Text>
          <KeyboardAwareScrollView bottomOffset={20}>
            <SignupForm route={route}/>
          </KeyboardAwareScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default SignUpv2;
