import {
  View,
  Text,
  TouchableOpacity,
  Image,
  Modal,
  ImageBackground,
  Animated,
} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../../utilities/Color';
const QuotesUpload = ({
  title = 'Upload',
  from = 'form',
  field = null,
  isError = true,
  errorMsg = '',
  uploadDocumentsHandler = () => {},
  getSignedUrlHandler = () => {},
  removeDocumentHandler = () => {},
  value = null,
  docsUploadResponse = null,
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const uploadHandler = payload => {
    (
      Array.isArray(state[field.fieldId])
        ? state[field.fieldId].length == 0
        : !state[field.fieldId]
    )
      ? uploadDocumentsHandler({
          ...payload,
        })
      : viewPhotosModalHandler();
  };
  const [state, setState] = useState({});
  useEffect(() => {
    setState({[field.fieldId]: value});
  }, [value]);
  useEffect(() => {
    state?.[field.fieldId]?.length == 0 && setIsModalVisible(false);
  }, [state?.[field.fieldId]?.length]);

  const viewPhotosModalHandler = () => {
    setIsModalVisible(!isModalVisible);

    if (!isModalVisible) {
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };
  const RenderModalViewPhotos = () => {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => {}}>
        <ImageBackground
          imageStyle={{opacity: 0.9}}
          blurRadius={1}
          source={require('../../../../../assets/v2/blur.png')}
          style={{height: '100%', width: '100%'}}>
          <TouchableOpacity
            style={style.overlay}
            onPress={() => {
              viewPhotosModalHandler();
            }}
          />
          <Animated.View style={[style.dropdown, {opacity: fadeAnim}]}>
            <View style={style.headerContainer}>
              <Text style={style.headerText}>{title}</Text>
            </View>
            {state[field.fieldId]?.map((option, i) => {
              return (
                <View key={option.id} style={style.option} onPress={() => {}}>
                  <View style={{width: '50%', marginRight: '5%'}}>
                    <Text
                      numberOfLines={1}
                      style={style.optionText}>{`${option.fileName}`}</Text>
                  </View>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-evenly',
                      alignItems: 'center',
                      width: '50%',
                    }}>
                    <TouchableOpacity
                      style={{
                        backgroundColor: Colors.BLUE_HEADER,
                        paddingHorizontal: '15%',
                        paddingVertical: '5%',
                        borderRadius: 5,
                      }}
                      onPress={() => {
                        getSignedUrlHandler(field, i);
                      }}>
                      <Text style={style.viewText}>View</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => {
                        removeDocumentHandler(field, option.url);
                      }}>
                      <Text
                        style={{
                          color: Colors.V2_Text,
                          fontWeight: '600',
                          fontSize: 18,
                        }}>
                        X
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </Animated.View>
        </ImageBackground>
      </Modal>
    );
  };
  return (
    <View>
      <View
        style={
          isError ? style.uploadMainContainerError : style.uploadMainContainer
        }>
        {isModalVisible &&
          state?.[field.fieldId]?.length > 0 &&
          RenderModalViewPhotos()}
        <View>
          <View
            style={
              (
                Array.isArray(state[field.fieldId])
                  ? state[field.fieldId].length > 0
                  : state[field.fieldId]
              )
                ? style.label
                : style.labelGray
            }>
            <Text
              numberOfLines={1}
              onPress={() => {
                uploadHandler({
                  ...field,
                  attributes: {
                    ...field.attributes,
                    documentId: field.attributes.doctype,
                  },
                });
              }}
              style={
                isError
                  ? style.labelTextError
                  : (
                      Array.isArray(state[field.fieldId])
                        ? state[field.fieldId].length > 0
                        : state[field.fieldId]
                    )
                  ? style.labelText
                  : style.labelTextGray
              }>
              {title}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => {
              // showDatePicker();
            }}>
            <View style={style.textInputSection}>
              <View style={style.section1}>
                {state[field.fieldId] && (
                  <Text style={style.textuploadTextSection}>
                    {state[field.fieldId]
                      .map(item => {
                        let newFileName =
                          item?.fileName || item?.filename || '';
                        newFileName =
                          newFileName.length > 15
                            ? newFileName.slice(-10)
                            : newFileName;
                        return newFileName;
                      })
                      ?.join(' & ')}
                  </Text>
                )}
              </View>

              <View style={style.section2}>
                <Text
                  onPress={() => {
                    uploadHandler({
                      ...field,
                      attributes: {
                        ...field.attributes,
                        documentId: field.attributes.doctype,
                      },
                    });
                  }}
                  style={style.textYears}>
                  {state[field.fieldId]?.length > 0 ? 'View All' : `Upload`}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <View>
        <Text style={style.errorMessage}>{errorMsg}</Text>
      </View>
    </View>
  );
};

export default QuotesUpload;
