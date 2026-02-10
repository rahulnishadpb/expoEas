import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
  TouchableWithoutFeedback,
} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import React, {useState, useMemo} from 'react';
import {SvgUri} from 'react-native-svg';
import OutlineButton from '../buttons/OutlineButton';
import {useSelector} from 'react-redux';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import Strings from '../../../../utilities/Strings';
import {CdnUrl} from '../../../../api/Configs';
import Loader from '../../../../common/v2/loader/Loader';

let uploadDocumentsJson = {
  driving: {
    fieldId: 'drivingLicenseUrls',
    docType: 3,
    title: "Upload Driver's License",
    files: [],
    errorMsg: '',
    validations: [
      {
        size: '10485760',
        allowedExtensions: ['png', 'jpg', 'jpeg', 'pdf'],
        docLimit: '2',
      },
    ],
  },
  mulkiya: {
    fieldId: 'mulkiyaUrls',
    docType: 4,
    title: 'Upload Car Registration',
    files: [],
    errorMsg: '',
    validations: [
      {
        size: '10485760',
        allowedExtensions: ['png', 'jpg', 'jpeg', 'pdf'],
        docLimit: '2',
      },
    ],
  },
  emirates: {
    fieldId: 'emiratesIdUrls',
    docType: 2,
    title: 'Upload Emirates ID',
    files: [],
    errorMsg: '',
    validations: [
      {
        size: '10485760',
        allowedExtensions: ['png', 'jpg', 'jpeg', 'pdf'],
        docLimit: '2',
      },
    ],
  },
};
const UploadDocuments = ({
  label = 'Upload',
  from = 'form',
  uploadDocumentsHandler = () => {},
  ...props
}) => {
  const Colors = getColors();
  const style = useMemo(() => createStyles(), []);
  const [openDocSelectionTypePopUp, setOpenDocSelectionTypePopUp] =
    useState(null);
  const modalvisibleHandler = () => {
    props.modalvisibleHandler(!props.isModalVisible);
  };
  // Card

  const UploadCard = ({
    text1 = "Upload Driver's License",
    text2 = 'Upload File',
    text3 = 'JPG, PNG or PDF, file size no more than 10MB',
    data = null,
    documentId = 3,
    from = 'drivingLicenseUrls',
    validations = [],
    ...props
  }) => {
    const docSelectionTypeHandler = (from, documentId, validations) => {
      setOpenDocSelectionTypePopUp({
        [from]: !openDocSelectionTypePopUp?.[from],
      });
      // uploadDocumentsHandler(from, documentId, validations);
    };
    const RenderChooseDocSelectionTypePopUp = ({
      from,
      documentId,
      validations,
      ...props
    }) => {
      return (
        <View style={style.screenContainer}>
          <TouchableOpacity
            onPress={() => {
              uploadDocumentsHandler(from, documentId, validations, 'file');
            }}
            style={{
              margin: '5%',
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '90%',
              alignSelf: 'center',
            }}>
            <Text style={style.optionText1}>{Strings.CHOOSE_FILES}</Text>
            <Image
              style={{width: 20, height: 20}}
              source={require('../../../../assets/v2/white-document.png')}
            />
          </TouchableOpacity>
          <View
            style={{
              backgroundColor: Colors.WHITE,
              opacity: 0.7,
              height: 0.8,
              marginVertical: '2.5%',
            }}
          />
          <TouchableOpacity
            onPress={() => {
              uploadDocumentsHandler(from, documentId, validations, 'image');
            }}
            style={{
              margin: '5%',
              flexDirection: 'row',
              justifyContent: 'space-between',
              width: '90%',
              alignSelf: 'center',
            }}>
            <Text style={style.optionText1}>{Strings.PHOTO_LIBRARY}</Text>
            <Image
              style={{width: 20, height: 20}}
              source={require('../../../../assets/v2/white-gallery.png')}
            />
          </TouchableOpacity>
        </View>
      );
    };
    const RenderErrorMsg = ({errorMsg = ''}) => {
      return (
        <View style={{width: '100%'}}>
          <View style={style.dividerDash} />
          <View>
            <Text style={style.errMsg}>{errorMsg}</Text>
          </View>
        </View>
      );
    };

    return (
      <View
        style={[
          style.signDigitalButton,
          {
            borderColor: Colors.GRAY_LINE,
            backgroundColor: props.errorState?.[from]?.status
              ? Colors.LIGHTEST_PINK
              : Colors.WHITE,
          },
        ]}>
        <View>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
            {text1 && (
              <View>
                <Text
                  style={{
                    color: Colors.V2_Text,
                    fontWeight: '700',
                    fontSize: 14,
                    marginBottom: '2.5%',
                  }}>
                  {text1}
                </Text>
              </View>
            )}

            {props.multipleDocumentUploaderRes?.[from] &&
              props.multipleDocumentUploaderRes?.[from].length < 2 &&
              props.multipleDocumentUploaderRes?.[from].length > 0 && (
                <View style={{width: '30%'}}>
                  <OutlineButton
                    onPress={() => {
                      docSelectionTypeHandler(from, documentId, validations);
                      // uploadDocumentsHandler(from, documentId, validations);
                    }}
                    outlineTitleColor={Colors.BLUE10}
                    outlineColor={Colors.BLUE10}
                    title={'ADD FILE'}
                  />
                </View>
              )}
          </View>
          {props.multipleDocumentUploaderRes?.[from] &&
            props.multipleDocumentUploaderRes?.[from].length < 2 &&
            props.multipleDocumentUploaderRes?.[from].length > 0 &&
            openDocSelectionTypePopUp?.[from] && (
              <RenderChooseDocSelectionTypePopUp
                from={from}
                documentId={documentId}
                validations={validations}
              />
            )}

          {!props.multipleDocumentUploaderRes?.[from] ||
          props.multipleDocumentUploaderRes?.[from].length < 1 ? (
            <View>
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                }}>
                <View style={{width: '10%'}}>
                  <SvgUri
                    height={50}
                    width={'100%'}
                    uri={`${CdnUrl()}/payment/new/src/assets/images/UploadDocuments/img-cloud-upload.svg`}
                  />
                </View>
                <View style={{width: '35%'}}>
                  {text2 && (
                    <Text style={{color: Colors.V2_Text, fontWeight: '500'}}>
                      {text2}
                    </Text>
                  )}
                  {text3 && (
                    <Text style={{fontSize: 12, color: Colors.GRAY11}}>
                      {text3}
                    </Text>
                  )}
                </View>
                <View style={{width: '40%', marginTop: '5%'}}>
                  <OutlineButton
                    onPress={() => {
                      docSelectionTypeHandler(from, documentId, validations);
                      // uploadDocumentsHandler(from, documentId, validations);
                    }}
                    outlineTitleColor={Colors.BLUE10}
                    outlineColor={Colors.BLUE10}
                    title={'SELECT FILE'}
                  />
                </View>
              </View>
              {openDocSelectionTypePopUp?.[from] && (
                <RenderChooseDocSelectionTypePopUp
                  from={from}
                  documentId={documentId}
                  validations={validations}
                />
              )}
              {props.errorState?.[from]?.status && (
                <RenderErrorMsg errorMsg={props.errorState?.[from]?.msg} />
              )}
            </View>
          ) : (
            <View style={{justifyContent: 'center', alignItems: 'center'}}>
              <View style={style.dividerDash} />
              {props.isLoader ? (
                <View style={{marginVertical: '10%'}}>
                  <Loader />
                </View>
              ) : (
                props.multipleDocumentUploaderRes?.[from]?.map((image, i) => {
                  return (
                    <View
                      key={image.url}
                      style={[
                        style.signDigitalButton,
                        {
                          borderColor: Colors.GREEN,
                          backgroundColor: '#f0fcf6a8',
                          flexDirection: 'row',
                          width: '100%',
                          justifyContent: 'space-between',
                        },
                      ]}>
                      <View style={[style.container3]}>
                        <View style={{width: '30%'}}>
                          <SvgUri
                            height={20}
                            width={20}
                            uri={`${CdnUrl()}/payment/new/src/assets/images/UploadDocuments/icon-circle-check-green.svg`}
                          />
                        </View>
                        <View style={{width: '65%'}}>
                          <Text style={style.text5} numberOfLines={1}>
                            {image.fileName}
                          </Text>
                        </View>
                      </View>
                      <TouchableOpacity
                        onPress={() => {
                          props.onViewDocumentsHandler(image.url);
                        }}
                        style={[style.container3, {width: '30%'}]}>
                        <View style={{width: '30%'}}>
                          <SvgUri
                            height={20}
                            width={20}
                            uri={`${CdnUrl()}/payment/new/src/assets/images/UploadDocuments/icon-view-blue.svg`}
                          />
                        </View>
                        <View style={{width: '65%'}}>
                          <Text style={style.text5} numberOfLines={1}>
                            View
                          </Text>
                        </View>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {
                          props.onRemoveDocumentsHandler(from, image.url);
                        }}
                        style={[style.container3, {width: '30%'}]}>
                        <View style={{width: '30%'}}>
                          <SvgUri
                            height={20}
                            width={20}
                            uri={`${CdnUrl()}/payment/new/src/assets/images/UploadDocuments/icon-circle-close-red.svg`}
                          />
                        </View>
                        <View style={{width: '65%'}}>
                          <Text style={style.text5} numberOfLines={1}>
                            Remove
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  );
                })
              )}
              {props.errorState?.[from]?.status && (
                <RenderErrorMsg errorMsg={props.errorState?.[from]?.msg} />
              )}
            </View>
          )}
        </View>
        <View></View>
      </View>
    );
  };
  const RenderModalContent = ({text1 = 'Upload Documents', text2 = ''}) => {
    let isDoneButtonVisible =
      props?.multipleDocumentUploaderRes?.[uploadDocumentsJson.driving.fieldId]
        ?.length > 0 ||
      props?.multipleDocumentUploaderRes?.[uploadDocumentsJson.mulkiya.fieldId]
        ?.length > 0 ||
      props?.multipleDocumentUploaderRes?.[uploadDocumentsJson.emirates.fieldId]
        ?.length > 0;
    return (
      <View>
        <ImageBackground
          imageStyle={{opacity: 0.9}}
          blurRadius={1}
          source={require('../../../../assets/v2/blur.png')}
          style={{height: '100%', width: '100%'}}>
          <SafeAreaView style={style.halfmodalMainSection}>
            <View style={style.halfmodalCloseSection}>
              <View style={style.halfmodalCloseSectionTextRecentSearchSection}>
                <Text style={style.halfmodalCloseSectionText}>{text1}</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  modalvisibleHandler();
                }}>
                <Text style={{color: Colors.V2_Text}}>✗</Text>
              </TouchableOpacity>
            </View>
            <View style={style.dividerSolid} />
            <View>
              <Text style={style.discriptionText}>
                {text2 ||
                  `Documents are the description for your car and you and help us in figuring out what’s the best price for your car insurance`}
              </Text>
            </View>
            <View style={{height: '70%'}}>
              <ScrollView
                indicatorStyle={'black'}
                showsVerticalScrollIndicator={true}>
                <TouchableWithoutFeedback
                  onPress={() => {
                    setOpenDocSelectionTypePopUp(null);
                  }}>
                  <View>
                    {uploadDocumentsJson && uploadDocumentsJson.driving && (
                      <View>
                        <UploadCard
                          multipleDocumentUploaderRes={
                            props.multipleDocumentUploaderRes
                          }
                          from={uploadDocumentsJson.driving.fieldId}
                          documentId={uploadDocumentsJson.driving.docType}
                          text1={uploadDocumentsJson.driving.title}
                          onViewDocumentsHandler={props.onViewDocumentsHandler}
                          onRemoveDocumentsHandler={
                            props.onRemoveDocumentsHandler
                          }
                          validations={uploadDocumentsJson.driving.validations}
                          {...props}
                        />
                      </View>
                    )}
                    <View>
                      {uploadDocumentsJson && uploadDocumentsJson.mulkiya && (
                        <UploadCard
                          multipleDocumentUploaderRes={
                            props.multipleDocumentUploaderRes
                          }
                          from={uploadDocumentsJson.mulkiya.fieldId}
                          documentId={uploadDocumentsJson.mulkiya.docType}
                          text1={uploadDocumentsJson.mulkiya.title}
                          onViewDocumentsHandler={props.onViewDocumentsHandler}
                          onRemoveDocumentsHandler={
                            props.onRemoveDocumentsHandler
                          }
                          validations={uploadDocumentsJson.mulkiya.validations}
                          {...props}
                        />
                      )}
                    </View>
                    <View>
                      {uploadDocumentsJson && uploadDocumentsJson.emirates && (
                        <UploadCard
                          multipleDocumentUploaderRes={
                            props.multipleDocumentUploaderRes
                          }
                          from={uploadDocumentsJson.emirates.fieldId}
                          documentId={uploadDocumentsJson.emirates.docType}
                          text1={uploadDocumentsJson.emirates.title}
                          onViewDocumentsHandler={props.onViewDocumentsHandler}
                          onRemoveDocumentsHandler={
                            props.onRemoveDocumentsHandler
                          }
                          validations={uploadDocumentsJson.emirates.validations}
                          {...props}
                        />
                      )}
                    </View>
                  </View>
                </TouchableWithoutFeedback>
              </ScrollView>
              {isDoneButtonVisible && (
                <View
                  style={{
                    width: '100%',
                    backgroundColor: Colors.WHITE,
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: '5%',
                  }}>
                  <TouchableOpacity
                    style={style.buttonContainer}
                    onPress={() => {
                      modalvisibleHandler();
                    }}>
                    <Text style={style.buttonText}>{Strings.DONE}</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </SafeAreaView>
        </ImageBackground>
      </View>
    );
  };

  const UploadDocumentsCard = ({...props}) => {
    return (
      <View>
        <View style={style.uploadDocumentsContainer}>
          <ImageBackground
            {...style.uploadDocumentsBackgroundImg}
            source={{
              uri: `${CdnUrl()}/payment/new/src/assets/images/UploadDocuments/bg-shape-img.svg`,
            }}>
            <View>
              <View>
                <View style={{margin: '2.5%'}}>
                  <Text style={style.text3}>Upload Documents</Text>
                  <Text style={style.text4}>
                    To get the best possible rates for Your beloved car, please
                    provide your documents.
                  </Text>
                </View>
                <View>
                  <TouchableOpacity
                    style={style.signDigitalButton}
                    onPress={() => {
                      modalvisibleHandler();
                    }}>
                    <View style={style.uploadDocumentImgCardContainer}>
                      <Image
                        style={[
                          style.signDigitalIcon,
                          {tintColor: Colors.BLUE_D1},
                          {height: 40, width: 40},
                        ]}
                        resizeMode="contain"
                        source={require('../../../../assets/v2/upload.png')}
                      />
                      <Text style={style.text2}>{label}</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>
      </View>
    );
  };

  // POPUP for user allow to select

  return (
    <View>
      {props.isModalVisible && (
        <View>
          <RenderModalContent {...props} />
        </View>
      )}
      <View>
        <UploadDocumentsCard {...props} />
      </View>
    </View>
  );
};

export default React.memo(UploadDocuments);
