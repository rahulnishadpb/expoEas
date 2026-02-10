import {
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  Image,
  View,
} from 'react-native';
import React, {useState} from 'react';
import {SafeAreaView} from 'react-native-safe-area-context';
import createStyles from './style';
import { useMemo } from 'react';
import { useSelector } from 'react-redux';
const RenderInsureredModal = ({isInssurerModalVisible, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={isInssurerModalVisible}
      onRequestClose={() => {
        props.insurerModalHandler && props.insurerModalHandler();
      }}>
      <ImageBackground
        imageStyle={{opacity: 0.9}}
        blurRadius={1}
        source={require('../../../../assets/v2/blur.png')}
        style={{height: '100%', width: '100%'}}>
        <TouchableOpacity
          onPress={() => {
            props.insurerModalHandler && props.insurerModalHandler();
          }}>
          <Image
            style={style.halfmodalCloseIcon}
            resizeMode="contain"
            source={require('../../../../assets/v2/close-black.png')}
          />
        </TouchableOpacity>
        <SafeAreaView style={style.halfmodalMainSection}>
          <View
            style={{
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View style={{marginBottom: '1%'}}>
              <Text style={style.insurerPartnerText2}>{props.text}</Text>
            </View>
            <Image
              resizeMode="stretch"
              style={{height: '90%', width: '90%'}}
              source={{uri: props.certificate}}
            />
          </View>
        </SafeAreaView>
      </ImageBackground>
    </Modal>
  );
};
const InsurerPartnerBanner = ({text, ...props}) => {
  const style = useMemo(() => createStyles(), []);
  const [isInssurerModalVisible, setIsInssurerModalVisible] = useState(false);
  const insurerModalHandler = () => {
    setIsInssurerModalVisible(!isInssurerModalVisible);
  };
  if (isInssurerModalVisible) {
    return (
      <RenderInsureredModal
        isInssurerModalVisible={isInssurerModalVisible}
        insurerModalHandler={insurerModalHandler}
        text={text}
        {...props}
      />
    );
  }
  return (
    <TouchableOpacity
      onPress={() => {
        insurerModalHandler();
      }}
      style={style.insurerPartnerBannerContainer}>
      <Text style={style.insurerPartnerText}>{text}</Text>
    </TouchableOpacity>
  );
};

export default InsurerPartnerBanner;
