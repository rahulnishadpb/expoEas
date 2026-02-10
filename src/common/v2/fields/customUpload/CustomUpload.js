import {
  Animated,
  ImageBackground,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';

import Loader from '../../loader/Loader';
import createStyles from './style';
import getColors from '../../../../utilities/Color';

const CustomUpload = ({
  title = 'Upload Document',
  placeholder = 'Upload File',
  value = [],
  disabled = false,
  onView = () => {},
  onUpload = () => {},
  onRemove = () => {},
  isLoading = false,
  errorMessageProp = '',
  isErrorProp = false,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();

  const [isModalVisible, setIsModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const titleAnim = useRef(
    new Animated.Value(value.length === 0 ? 1 : 0),
  ).current; // 1 = Centered, 0 = Moved up

  useEffect(() => {
    if (value.length === 0) {
      setIsModalVisible(false);
    }
    Animated.timing(titleAnim, {
      toValue: value.length === 0 ? 1 : 0, // Animate position based on data
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const toggleModal = () => {
    setIsModalVisible(!isModalVisible);
    Animated.timing(fadeAnim, {
      toValue: isModalVisible ? 0 : 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };
  const handleUpload = () => {
    if (disabled) {
      toggleModal();
    } else {
      value.length > 0 ? toggleModal() : onUpload();
    }
  };
  const handleAddMore = () => {
    onUpload();
  };
  return (
    <View {...props} style={style.container}>
      <Animated.Text
        disabled={disabled}
        onPress={() => handleUpload()}
        style={[
          style.title,
          {
            top: titleAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [10, 35], // Moves up when data exists
            }),
            fontSize: titleAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [14, 15], // Adjusts font size
            }),
          },
          isErrorProp && {color: Colors.RED},
          disabled && {color: Colors.GRAY1},
        ]}>
        {title}
      </Animated.Text>

      <TouchableOpacity
        onPress={() => handleUpload()}
        style={[
          style.uploadMainContainer,
          isErrorProp && style.uploadMainContainerError,
          disabled && {borderColor: Colors.GRAY1},
        ]}>
        <Text
          style={[
            style.uploadText,
            isErrorProp && {color: Colors.RED},
            disabled && {color: Colors.GRAY1},
          ]}
          numberOfLines={1}
          ellipsizeMode="middle">
          {value.length > 0
            ? value.map(eachValue => eachValue.name).join(' & ')
            : ''}
        </Text>
        <Text style={[style.uploadText, isErrorProp && {color: Colors.RED}]}>
          {value.length > 0 ? 'View/Add' : 'Upload'}
        </Text>
      </TouchableOpacity>

      {!!errorMessageProp && isErrorProp && (
        <Text style={style.errorMessage}>{errorMessageProp}</Text>
      )}

      <Modal
        animationType="slide"
        transparent
        visible={isModalVisible}
        onRequestClose={toggleModal}>
        <ImageBackground
          imageStyle={{opacity: 0.9}}
          blurRadius={1}
          source={require('../../../../assets/v2/blur.png')}
          style={{height: '100%', width: '100%'}}>
          <TouchableOpacity style={style.overlay} onPress={toggleModal} />
          <Animated.View style={[style.dropdown, {opacity: fadeAnim}]}>
            <View style={style.headerContainer}>
              <Text style={style.headerText}>{title}</Text>
              <TouchableOpacity
                style={[
                  {
                    backgroundColor: Colors.BLUE_HEADER,
                    padding: 8,
                    borderRadius: 5,
                  },
                  (props.field.attributes.docLimit <= value.length ||
                    disabled) && {
                    opacity: 0.7,
                  },
                ]}
                disabled={
                  props.field.attributes.docLimit <= value.length || disabled
                }
                onPress={() => handleAddMore()}>
                {isLoading ? (
                  <Loader size="small" color={Colors.BLUE1} />
                ) : (
                  <Text style={style.viewText}>Add</Text>
                )}
              </TouchableOpacity>
            </View>

            {value.map((doc, i) => (
              <View key={doc.docId || doc.id || `doc-${i}`} style={style.option}>
                <Text numberOfLines={1} style={style.optionText}>
                  {doc.name}
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-evenly',
                    alignItems: 'center',
                    width: '30%',
                  }}>
                  <TouchableOpacity
                    style={{
                      backgroundColor: Colors.BLUE_HEADER,
                      padding: 8,
                      borderRadius: 5,
                    }}
                    onPress={() => onView(doc.docId)}>
                    <Text style={style.viewText}>View</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    disabled={disabled}
                    onPress={() => onRemove(doc.docId)}>
                    <Text
                      style={{
                        color: disabled ? Colors.DISABLE_GRAY : Colors.V2_Text,
                        fontWeight: '600',
                        fontSize: 18,
                      }}>
                      X
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
            <View
              style={{width: '95%', alignSelf: 'center', marginVertical: '5%'}}>
              {!!errorMessageProp && isErrorProp && (
                <Text style={style.errorMessage}>{errorMessageProp}</Text>
              )}
            </View>
          </Animated.View>
        </ImageBackground>
      </Modal>
    </View>
  );
};

export default CustomUpload;
