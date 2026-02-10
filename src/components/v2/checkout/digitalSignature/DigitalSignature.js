import {View, Text, Modal, Image, TouchableOpacity} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import ImageCropPicker from 'react-native-image-crop-picker';
import {useNavigation} from '@react-navigation/native';
import {useSelector} from 'react-redux';
import createStyles from './style';
import Strings from '../../../../utilities/Strings';
import Icons from '../../../../utilities/IconsV2';
import RouteKeys from '../../../../utilities/keys/RouteKeys';

const DigitalSignature = ({
  previousDigitalSignImage = null,
  availableOptionsLabel = null,
  selectedOption = null,
  handleSelectOption = () => {},
  isCameraEnable = true,
  isUploadEnable = true,
  isDigitalSignEnable = true,
  v2Quotes,
  enquiries,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const [availableOptions, setAvailableOptions] = useState([
    {
      id: 0,
      name: Strings.SIGN_ON_SCREEN,
      iconUrl: Icons.IC_PEN,
      isActive: true,
    },
    {
      id: 1,
      name: Strings.CAMERA,
      iconUrl: Icons.IC_CAMERA,
      isActive: true,
    },
    {
      id: 2,
      name: Strings.UPLOAD,
      iconUrl: Icons.IC_UPLOAD,
      isActive: true,
    },
  ]);
  useEffect(() => {
    if (availableOptionsLabel && !Array.isArray(availableOptionsLabel)) {
      throw new Error('availableOptionsLabel should be of Array type');
    } else {
      let tempArray = null;
      availableOptionsLabel &&
        availableOptionsLabel.map((available, i) => {
          let tempArray = [...availableOptions];
          if (available) {
            tempArray[i].name = available;
          }
        });
      tempArray && setAvailableOptions([...tempArray]);
    }
  }, [availableOptionsLabel]);
  useEffect(() => {
    let tempArray = [...availableOptions];
    if (!isDigitalSignEnable) {
      tempArray[0].isActive = false;
    }
    if (!isCameraEnable) {
      tempArray[1].isActive = false;
    }
    if (!isUploadEnable) {
      tempArray[2].isActive = false;
    }
  }, [isCameraEnable, isDigitalSignEnable, isUploadEnable]);

  useEffect(() => {
    selectedOption && onSelectOptionHandler(selectedOption);
  }, [selectedOption]);
  useEffect(() => {
    props.modalVisible !== null && setModalVisible(props.modalVisible);
  }, [props.modalVisible]);
  const navigation = useNavigation();
  const [modalVisible, setModalVisible] = useState(false);
  const onSelectOptionHandler = option => {
    let from = props.from;
    if (option == -1) {
      navigation.navigate(RouteKeys.CAPTURE, {
        ...props,
        mode: -1,
        photoUri: `${previousDigitalSignImage}`,
        isVerifySignScreen: true,
        enquiries,
        v2Quotes,
        from,
      });
      props.setModalVisible(false);
    } else if (option == 2) {
      handleUploadFromGallery(option, from);
    } else {
      navigation.navigate(RouteKeys.CAPTURE, {
        ...props,
        mode: option,
        from,
        isVerifySignScreen: false,
        enquiries,
        v2Quotes,
      });
      props.setModalVisible(false);
    }
    handleSelectOption(option, from);
  };
  const handleUploadFromGallery = async (option, from) => {
    try {
      const image = await ImageCropPicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
        includeBase64: true,
      });
      console.log(image, 'image>>>');
      if (image) {
        navigation.navigate(RouteKeys.CAPTURE, {
          mode: option,
          photoUri: image.path,
          image: image,
          isVerifySignScreen: true,
          enquiries,
          v2Quotes,
          from,
        });
        setModalVisible(false);
      }
    } catch (error) {
      console.log('Image selection error:', error);
      if (
        error.message === 'User cancelled image selection' ||
        error.code === '-128'
      ) {
        console.log('Image picker was cancelled');
      } else {
        console.log('Error selecting image:', error);
      }
    }
  };
  return (
    modalVisible && (
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          props.setModalVisible(!modalVisible);
        }}>
        <TouchableOpacity
          activeOpacity={1}
          style={[
            style.backdrop,
            {height: previousDigitalSignImage ? '70%' : '80%'},
          ]}
          onPress={() => props.setModalVisible(!modalVisible)}
        />

        <View style={style.modalContainer}>
          <View style={style.modalContent}>
            <TouchableOpacity
              onPress={() => {
                props.setModalVisible(!modalVisible);
              }}
              style={style.crossButtonContainer}>
              <Text style={style.crossButtonText}>X</Text>
            </TouchableOpacity>
            <View>
              {previousDigitalSignImage && (
                <Text style={style.text1}>{Strings.YOUR_LAST_SIGNATURE}</Text>
              )}
            </View>
            {previousDigitalSignImage && (
              <View style={style.option2}>
                <Image
                  source={{uri: previousDigitalSignImage}}
                  style={style.previousImage} // Adjust width and height as needed
                />
                <TouchableOpacity onPress={() => onSelectOptionHandler(-1)}>
                  <Text style={style.selectButton}>{Strings.SELECT}</Text>
                </TouchableOpacity>
              </View>
            )}
            {availableOptions &&
              availableOptions
                .filter(availableOption => availableOption.isActive)
                .map(availableOption => {
                  return (
                    <TouchableOpacity
                      key={availableOption.name}
                      style={style.option}
                      onPress={() => onSelectOptionHandler(availableOption.id)}>
                      {availableOption.iconUrl && (
                        <Image
                          style={style.optionImg}
                          source={availableOption.iconUrl}
                        />
                      )}
                      <Text style={style.optionText}>
                        {availableOption.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
          </View>
        </View>
      </Modal>
    )
  );
};

export default DigitalSignature;
