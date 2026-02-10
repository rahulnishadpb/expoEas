import {View, Text, TouchableOpacity, Modal} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React from 'react';
import Strings from '../../../utilities/Strings';
import {useIsFocused, useNavigation} from '@react-navigation/native';
import {useState} from 'react';
import {useEffect} from 'react';

import {useDispatch} from 'react-redux';
import {useMemo} from 'react';
import createStyles from './style';
import ButtonsCheckout from '../../../common/v2/button/ButtonsCheckout';
import URLUtils from '../../../utilities/URLUtils';
const FallbackPopup = ({
  fallbackConfig = null,
  isFallbackVisible = false,
  setIsFallbackVisible,
  emptyFallback,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [isFallbackModalVisible, setIsFallbackModalVisible] = useState(true);
  const dispatch = useDispatch();
  const navigator = useNavigation();

  const isFocused = useIsFocused();

  useEffect(() => {
    if (props.isFallbackModalVisible) {
      setIsFallbackModalVisible(props.isFallbackModalVisible);
    }
  }, [props.isFallbackModalVisible]);




  useEffect(() => {
    const isValidRedirection =
      fallbackConfig && !fallbackConfig?.config?.message;
    // isValidRedirection if Fallback occurs without any message in that case user should redirect to valid route without Popup
    isValidRedirection &&
      isFocused &&
      URLUtils.validateFallbackRedirection(navigator, fallbackConfig);
  }, [isFocused, fallbackConfig]);

  const onContinuePressHandler = async () => {
    if (fallbackConfig?.config?.url) {
      try {
        await URLUtils.validateFallbackRedirection(navigator, fallbackConfig);
        return setIsFallbackModalVisible(false);
      } catch (error) {
        console.log(error, 'error');
      }
    } else {
      setIsFallbackModalVisible(false);
      emptyFallback();
    }
  };
  const RenderFallbackModal = useMemo(() => {
    console.log(fallbackConfig, ' fallbackConfig');

    if (!fallbackConfig?.config?.message) {
      return null;
    } else if (
      fallbackConfig.subType == Strings.PREMIUM_CHANGE_INTIMATION &&
      fallbackConfig.type == 'POPUP'
    ) {
      return (
        <Modal
          animationType="fade"
          transparent={true}
          visible={isFallbackModalVisible}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <View style={style.mainHeaderContainer}>
              <View style={style.headerContainer}>
                <Text style={style.headerText}>{Strings.ALERT}</Text>
              </View>
              <View style={style.msgContainer}>
                <Text style={style.msgText}>
                  {fallbackConfig?.config?.message || Strings.WE_NOTICED_A_FEW}
                </Text>
              </View>
              {fallbackConfig?.config?.url && (
                <View style={style.buttonContainer}>
                  <View style={{width: '45%'}}>
                    <ButtonsCheckout
                      onPress={onContinuePressHandler}
                      title={Strings.GO_BACK_TO_QUOTES}
                    />
                  </View>
                  <View style={{width: '45%'}}>
                    <ButtonsCheckout
                      onPress={() => {
                        setIsFallbackModalVisible(false);
                        setIsFallbackVisible(false);
                      }}
                      title={'Continue'}
                    />
                  </View>
                </View>
              )}
            </View>
          </SafeAreaView>
        </Modal>
      );
    } else
      return (
        <Modal
          animationType="fade"
          transparent={true}
          backdropOpacity={0}
          visible={isFallbackModalVisible}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <View style={style.mainHeaderContainer}>
              <View style={style.headerContainer}>
                <Text style={style.headerText}>
                  {fallbackConfig?.config?.title || Strings.INCOMPLETE_DETAILS}
                </Text>
              </View>
              <View style={style.msgContainer}>
                <Text style={style.msgText}>
                  {fallbackConfig?.config?.message || Strings.WE_NOTICED_A_FEW}
                </Text>
              </View>
              {
                <TouchableOpacity
                  onPress={() => {
                    onContinuePressHandler();
                  }}
                  style={style.continueButtonContainer}>
                  <Text style={style.continueButtonText}>
                    {fallbackConfig?.config?.url
                      ? Strings.CONTINUE_TO_FILL_IN
                      : Strings.OK}
                  </Text>
                </TouchableOpacity>
              }
            </View>
          </SafeAreaView>
        </Modal>
      );
  }, [fallbackConfig, isFallbackVisible, isFallbackModalVisible]);
  return <>{RenderFallbackModal}</>;
};

export default FallbackPopup;
