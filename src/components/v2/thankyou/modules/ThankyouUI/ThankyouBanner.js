import React, {useMemo, useState} from 'react';
import {TouchableOpacity} from 'react-native';
import createStyles from './ThankyouStyle';
import {useSelector} from 'react-redux';
import {Image} from 'react-native';
import Icons from '../../../../../utilities/IconsV2';
import {useNavigation} from '@react-navigation/native';
import {COUNTRY_PRODUCT_IDS} from '../../../../../utilities/Constants';
import {createLead} from '../../../../../api/GenericService';
import URLUtils from '../../../../../utilities/URLUtils';
import AppNav from '../../../../../config/AppNav';
import StorageUtils from '../../../../../utilities/StorageUtils';
import StorageKeys from '../../../../../utilities/keys/StorageKeys';

const ThankyouBanner = () => {
  const style = useMemo(() => createStyles(), []);
  const {pageDetails} = useSelector(state => state.thankyou);
  const navigator = useNavigation();
  const enquiry = useSelector(state => state?.thankyou?.parentEnquiries);
  const [isLoading, setIsLoading] = useState(false);

  const {
    name,
    mobileNumber,
    email,
    dateOfBirth,
    altMobileNumber,
    isWhatsappEnabled,
    enquiryId,
    income,
    countryProductId,
  } = enquiry;

  const createCrossSellLead = async () => {
    setIsLoading(true);
    let leadResponse = {};

    try {
      const storedEnquiryId = StorageUtils.getDataFromStorage(
        StorageKeys.ENQUIRY_ID,
      );
      if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_4) {
        let termParams = {
          countryProductId: 5,
          name: name,
          mobileNumber: mobileNumber,
          cachedEnquiryId: enquiryId,
          email: email,
          dateOfBirth: dateOfBirth,
          altMobileNumber: altMobileNumber,
          isWhatsappEnabled: isWhatsappEnabled,
          referenceId: enquiryId,
          utmSource: 'CrossSell',
          utmMedium: 'LeadID',
          utmTerm: 'Investment',
          utmCampaign: 'ThankYouPage',
        };
        leadResponse = await createLead(termParams, 3, pageDetails?.refUrl);
      } else if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5) {
        let investmentAmount = 0.2 * income;
        if (investmentAmount < 1000) {
          investmentAmount = 1000;
        }
        let investmentParams = {
          countryProductId: 4,
          name: name,
          mobileNumber: mobileNumber,
          cachedEnquiryId: enquiryId,
          email: email,
          dateOfBirth: dateOfBirth,
          altMobileNumber: altMobileNumber,
          isWhatsappEnabled: isWhatsappEnabled,
          referenceId: enquiryId,
          utmSource: 'CrossSell',
          utmMedium: 'LeadID',
          utmTerm: 'Term Insurance',
          utmCampaign: 'whole_life',
          income: income,
          investmentAmount: investmentAmount, //-- 20% of Monthly Salary with the lowest value to be 1000 AED
          investmentTerm: 10, //-- default
          withdrawalTerm: 10, //--default
          investmentFrequency: 12, //--default
        };
        leadResponse = await createLead(
          investmentParams,
          4,
          pageDetails?.refUrl,
        );
      }

      if (
        leadResponse.next.type === 'REDIRECT' &&
        leadResponse?.next?.config?.url
      ) {
        if (leadResponse.enquiryId) {
          StorageUtils.saveDataToStorage(
            StorageKeys.ENQUIRY_ID,
            leadResponse.enquiryId,
          );
        }
        URLUtils.validateDeepLinkingRedirection(
          navigator,
          AppNav,
          leadResponse.next.config.url,
        );
      }
    } catch (error) {
      console.error('Error creating cross-sell lead:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TouchableOpacity
      style={style.bannerContainer}
      onPress={createCrossSellLead}
      disabled={isLoading}>
      <Image
        style={[
          style.img,
          {
            height: countryProductId === 5 ? 240 : 285,
          },
        ]}
        source={{
          uri:
            countryProductId === 5
              ? Icons.IC_TERM_THANKYOU_BANNER
              : Icons.IC_INVEST_THANKYOU_BANNER,
        }}
      />
    </TouchableOpacity>
  );
};

export default ThankyouBanner;
