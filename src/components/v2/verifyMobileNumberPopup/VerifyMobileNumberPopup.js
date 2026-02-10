import {
  View,
  KeyboardAvoidingView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import React, {memo, useMemo} from 'react';
import VerifyMobileNumber from '../verifyNumberScreen/VerifyNumberScreen';
import {useSelector} from 'react-redux';
import createStyles from './style';

const VerifyMobileNumberPopup = memo(
  ({visiblity, visiblityHandler, getValue = () => {}}) => {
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
          style={style.verifyPopupContainer}
          behavior={Platform.OS == 'ios' ? 'padding' : 'height'}>
          <TouchableOpacity
            activeOpacity={1}
            style={style.backdrop}
            onPress={() => {
              visiblityHandler();
            }}
          />
          <View
            style={{
              width: '95%',
              marginHorizontal: '2.5%',
              marginVertical: '5%',
            }}>
            <VerifyMobileNumber
              onClose={visiblityHandler}
              getValue={getValue}
            />
          </View>
        </KeyboardAvoidingView>
      </Modal>
    );
  },
);

export default VerifyMobileNumberPopup;
