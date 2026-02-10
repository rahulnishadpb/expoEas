import React, {memo, useEffect, useMemo, useState} from 'react';
import {View, Text, Image, ScrollView} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useSelector} from 'react-redux';
import createStyles from './style';
import IntialHeader from '../header/IntialHeader';
import Icons from '../../../utilities/IconsV2';
import getColors from '../../../utilities/Color';
import Strings from '../../../utilities/Strings';
import SecondaryNumber from '../secondaryNumber/SecondaryNumber';
import GetinTouchSectionType2 from '../getinTouchSection/GetinTouchSectionType2';
import SwitchInputThankYou from '../quetionContainer/queTypes/switch/SwitchInputThankYou';
import {CommonActions, useIsFocused, useNavigation} from '@react-navigation/native';
import {thankyouEnquiries} from '../thankyou/api/thankYouApiCall';
import {AnalyticsManagerV2} from '../../../config/analytics/AnalyticsManagerV2';
import StorageUtils from '../../../utilities/StorageUtils';
import StorageKeys from '../../../utilities/keys/StorageKeys';
import RouteKeys from '../../../utilities/keys/RouteKeys';
let whatsappFeild = {
  fieldId: 'isWhatsappEnabled',
  trackingId: 'whatsappEnabled',
  fieldType: 'switchButton',
  displayFormat: '',
  attributes: {
    required: true,
    notFormMember: false,
    width: '42%',
  },
  validations: [],
  constraints: {
    equations: [
      {
        equation: 'mobileNumber != null',
        keys: [
          {
            type: 'number',
            key: 'mobileNumber',
          },
        ],
        id: 'eq1',
      },
    ],
    masterEquation: 'eq1',
  },
  dependsOn: ['mobileNumber'],
};

const StaticThankyouPage = memo(({...props}) => {
  const [enquiries, setEnquiries] = useState(null);
  const [jsonData, setJsonData] = useState(null);
  const [isWhatappNumberEdit, setIsWhatappNumberEdit] = useState(0);
  const [countryProductId, setCountryProductId] = useState(null);
  const [enquiryId, setEnquiryId] = useState(null);
  const [refUrl, setRefUrl] = useState(null);
  const [thankYouFromPage, setThankYouFromPage] = useState(null);
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const navigator = useNavigation();
  const isFocused = useIsFocused();
  useEffect(() => {
    if (isFocused) {
      getFooterInfoFromCache();
    }
  }, [isFocused]);

  const getFooterInfoFromCache = async () => {
    try {
      const storedHomeJsonData = StorageUtils.getDataFromStorage(
        StorageKeys.HOMEJSON_DATA,
      );
      setJsonData(storedHomeJsonData);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    let params = null;
    if (enquiryId) {
      params = {
        enquiryIds: [enquiryId],
      };
    }
    params &&
      thankyouEnquiries(params, refUrl, countryProductId)
        .then(res => {
          setEnquiries(res);
        })
        .catch(err => {
          console.log(err, 'error');
        });
  }, [enquiryId]);

  useEffect(() => {
    (() => {
      if (isFocused) {
        try {
          let storedEnquiryId = StorageUtils.getDataFromStorage(
            StorageKeys.ENQUIRY_ID,
          );
          let storedCountryProductId = StorageUtils.getCountryProductId();
          let newRefererurl = null;
          let newEnquiryId = null;
          let newCountryProductId = null;
          if (props?.route?.params?.url) {
            newRefererurl = props?.route?.params?.url;
          }
          if (storedCountryProductId && storedCountryProductId != 17) {
            newCountryProductId = storedCountryProductId;
          } else if (props?.route?.params?.countryProductId) {
            StorageUtils.saveDataToStorage(
              StorageKeys.COUNTRYPRODUCT_ID,
              props?.route?.params?.countryProductId,
            );
            newCountryProductId = props?.route?.params?.countryProductId;
          }

          if (storedEnquiryId) {
            newEnquiryId = storedEnquiryId;
          } else if (props?.route?.params?.enquiryId) {
            StorageUtils.saveDataToStorage(
              StorageKeys.ENQUIRY_ID,
              props?.route?.params?.enquiryId,
            );
            newEnquiryId = props?.route?.params?.enquiryId;
          }
          if (newCountryProductId) {
            setCountryProductId(newCountryProductId);
          }
          if (newEnquiryId) {
            setEnquiryId(newEnquiryId);
          }
          if (newRefererurl) {
            setRefUrl(newRefererurl);
          }
          if (props?.route?.params?.from) {
            setThankYouFromPage(props?.route?.params?.from);
          }
        } catch (error) {
          console.log(error, 'error');
          return err;
        }
      }
    })();
  }, [isFocused, props?.route?.params?.countryProductId]);
  useEffect(() => {
    if (enquiries) {
      AnalyticsManagerV2()
        .then(res => {
          res.ThankyouPageView({
            country_product_id: enquiries?.enquiries?.[0]?.countryProductId,
            utm_medium: enquiries?.enquiries?.[0]?.utmMedium,
            source_id: enquiries?.enquiries?.[0]?.sourceId?.id,
            utm_source: enquiries?.enquiries?.[0]?.utmSource,
            utm_campaign: enquiries?.enquiries?.[0]?.utmCampaign,
            device_id: enquiries?.enquiries?.[0]?.deviceId,
            lead_id: enquiries?.enquiries?.[0]?.pbMatrixLeadId,
            parent_lead_id: enquiries?.enquiries?.[0]?.pbMatrixLeadId,
            enquiry_id: enquiries?.enquiries?.[0]?.enquiryId,
          });
        })
        .catch(err => {
          console.log(err, 'err at ThankyouPageView in ThankYouPage.js');
        });
    }
  }, [enquiries]);

  const WhatappNumberEditHandler = () => {
    setIsWhatappNumberEdit(isWhatappNumberEdit + 1);
  };
  const navigateToHome = () => {
    navigator.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: RouteKeys.PB_TABS,
          },
        ],
      })
    );
  };
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={style.screen}>
        <IntialHeader
          onBackHandler={navigateToHome}
          adjacentTitle={'Go to Home'}
        />
        <ScrollView>
          <View style={style.ImageSection}>
            <Image
              style={{
                height: 150,
                width: 280,
              }}
              resizeMode="contain"
              source={{
                uri: 'https://cdn.policybazaar.ae/pbuae/images/thankyou-co-health-mobile-app.png',
              }}
            />
            <Text style={style.text1}>{Strings.OUR_EXPERT_WILL_GET}</Text>
          </View>
          <View style={style.nextStepsSection}>
            <View style={style.imageContainer}>
              <Image
                style={style.icons2}
                resizeMode="contain"
                source={{
                  uri: Icons.IC_ARROWN,
                }}
              />
              <Text style={style.text2}>{Strings.NEXT_STEPS}</Text>
            </View>
            <View style={style.blockListing}>
              <View style={style.blockLiFlex}>
                <View style={style.checkmarkContainer}>
                  <Text style={style.checkmark}>✓</Text>
                </View>
                <Text style={style.textline}>{Strings.OUR_EXPERT_WILL}</Text>
              </View>
              <View style={style.blockLiFlex}>
                <View style={style.checkmarkContainer}>
                  <Text style={style.checkmark}>✓</Text>
                </View>
                <Text style={style.textline}>{Strings.THEY_WILL_GUIDE}</Text>
              </View>
              <View style={style.blockLiFlex}>
                <View style={style.checkmarkContainer}>
                  <Text style={style.checkmark}>✓</Text>
                </View>
                <Text style={style.textline}>{Strings.THEY_WILL_GET}</Text>
              </View>
            </View>
          </View>

          <View style={style.caseContainer}>
            <Text style={style.caseText}>{Strings.IN_CASE_OF}</Text>
            <View style={style.editNumberSection}>
              <SwitchInputThankYou
                field={whatsappFeild}
                placeholder={whatsappFeild.attributes.placeholder}
                title={whatsappFeild.fieldId}
                WhatappNumberEditHandler={WhatappNumberEditHandler}
                refUrl={refUrl}
              />
              <SecondaryNumber
                WhatappNumberEditHandler={WhatappNumberEditHandler}
                isEdit={isWhatappNumberEdit}
                refUrl={refUrl}
              />
            </View>
            <View>
              {jsonData?.footer && (
                <GetinTouchSectionType2 footerInfo={jsonData.footer} />
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
});

export default StaticThankyouPage;
