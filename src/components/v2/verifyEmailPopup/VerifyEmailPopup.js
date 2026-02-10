import {
  View,
  KeyboardAvoidingView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import React, {memo} from 'react';
import VerifyEmailScreen from '../verifyEmailScreen/VerifyEmailScreen';
import { useSelector } from 'react-redux';
import { useMemo } from 'react';
import createStyles from './style';
import getColors from '../../../utilities/Color';

const VerifyEmailPopup = memo(
  ({visiblity, visiblityHandler, getValue = () => {}}) => {
  const Colors = getColors()
  const style = useMemo(() => createStyles(), []);
    return (
      <Modal
        visible={visiblity}
        transparent={false}
        animationType={'slide'}
        onRequestClose={() => {
          visiblityHandler();
        }}>
        <KeyboardAvoidingView
          style={{flex: 1,backgroundColor:Colors.WHITE}}
          behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
          <TouchableOpacity
            activeOpacity={1}
            style={style.backdrop}
            onPress={() => {
              visiblityHandler();
            }}
          />
          <View
            style={style.verifyEmailScreenSection}>
            <VerifyEmailScreen onClose={visiblityHandler} getValue={getValue} />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    );
  },
);

export default VerifyEmailPopup;
