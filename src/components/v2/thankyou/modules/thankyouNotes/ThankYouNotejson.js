import {useSelector} from 'react-redux';
import {COUNTRY_PRODUCT_IDS} from '../../../../../utilities/Constants';
import {useNavigation} from '@react-navigation/native';
import {Text, TouchableOpacity} from 'react-native';
import Strings from '../../../../../utilities/Strings';
import getColors from '../../../../../utilities/Color';
import createStyles from './ThankYouNoteStyle';
import { useMemo } from 'react';
import RouteKeys, { TabKeys } from '../../../../../utilities/keys/RouteKeys';

export const ThankYouNotejson = props => {
  const {planData, pageDetails, parentEnquiries} = useSelector(
    state => state.thankyou,
  );
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const navigation = useNavigation();

  const iconFile =
    'https://cdn.policybazaar.ae/pbuae/images/icon-file-mobile-app.png';
  const iconTime =
    'https://cdn.policybazaar.ae/pbuae/images/icon-time-mobile-app.png';

  const handleMyAccountPress = () => {
    navigation.navigate(RouteKeys.PB_TABS, {activeTab: TabKeys.ACCOUNT});
  };
  const MyAccountLink = () => (
    <Text>
      {Strings.TO_VIEW_THE}
      <Text
        onPress={handleMyAccountPress}
        style={{color: Colors.CHECK_BLUE, fontWeight: 'bold'}}>
        {Strings.MY_ACCOUNT}
      </Text>
      .<Text>{` ${Strings.CLICK_ON_POLICIES}`}</Text>
      <Text>{` Also, the policy copy has been sent to your email: ${parentEnquiries?.email}`}</Text>
    </Text>
  );

  switch (pageDetails?.countryProductId) {
    case COUNTRY_PRODUCT_IDS.PRODUCT_ID_1:
      return {
        title: 'Next Steps',
        msg: [
          {
            logo: iconFile,
            description:
              'We’ll verify your documents and contact you if needed.',
          },
          {
            logo: iconFile,
            description:
              'After verification, your application will be sent to the insurer for approval and policy issuance.',
          },
          {
            logo: iconTime,
            description: <MyAccountLink />,
          },
        ],
      };

    case COUNTRY_PRODUCT_IDS.PRODUCT_ID_2:
      if (planData?.isIntegrated) {
        return {
          msg: [
            {
              logo: iconFile,
              description: <MyAccountLink />,
            },
            {
              logo: iconTime,
              description:
                'In case there is a delay due to any exception or need for any additional details, our team will get in touch with you. You can also reach us on',
            },
          ],
        };
      } else {
        return {
          msg: [
            {
              logo: 'https://cdn.policybazaar.ae/pbuae/images/icon-file-lock.svg',
              description:
                'Your insurance policy will be issued & activated within 24 working hours.',
            },
            {
              logo: iconFile,
              description: <MyAccountLink />,
            },
            {
              logo: iconTime,
              description:
                'In case there is a delay due to any exception or need for any additional details, our team will get in touch with you. You can also reach us on',
            },
          ],
        };
      }

    case COUNTRY_PRODUCT_IDS.PRODUCT_ID_3:
      if (planData?.isIntegrated) {
        return {
          msg: [
            {
              logo: iconFile,
              description: <MyAccountLink />,
            },
            {
              logo: iconTime,
              description:
                'In case there is a delay due to any exception or need for any additional details, our team will get in touch with you. You can also reach us on',
            },
          ],
        };
      } else {
        return {
          msg: [
            {
              logo: 'https://cdn.policybazaar.ae/pbuae/images/icon-file-lock.svg',
              description:
                'Your insurance policy will be issued & activated within 24 working hours.',
            },
            {
              logo: iconFile,
              description: <MyAccountLink />,
            },
            {
              logo: iconTime,
              description:
                'In case there is a delay due to any exception or need for any additional details, our team will get in touch with you. You can also reach us on',
            },
          ],
        };
      }

    case COUNTRY_PRODUCT_IDS.PRODUCT_ID_4:
      return {
        title: 'Next Steps',
        msg: [
          {
            logo: iconFile,
            description:
              'Your Insurance policy will be issued and sent to you within 24 working hours. In case there is a delay due to any exception or need for any additional details, our team will get in touch with you.',
          },
        ],
      };

    case COUNTRY_PRODUCT_IDS.PRODUCT_ID_5:
      return {
        title: 'Next Steps',
        msg: [
          {
            logo: iconFile,
            description:
              'We greatly value your continued support. Please feel free to reach out to us with any suggestions or concerns.',
          },
          {
            logo: iconTime,
            description: <MyAccountLink />,
          },
        ],
      };

    case COUNTRY_PRODUCT_IDS.PRODUCT_ID_6:
      return {
        title: 'What to expect next?',
        msg: [
          {
            logo: 'https://cdn.policybazaar.ae/pbuae/images/icon-dial.svg',
            description: 'Our team will be in touch with you',
          },
          {
            logo: 'https://cdn.policybazaar.ae/pbuae/images/file-upload.svg',
            description:
              'Please share the documents required by the insurer for issuing your policy with our team.',
          },
          {
            logo: 'https://cdn.policybazaar.ae/pbuae/images/note-edit.svg',
            description:
              'Fill in the additional required details and check the ones that are already filled in as per the forms shared by our team.',
          },
          {
            logo: 'https://cdn.policybazaar.ae/pbuae/images/agent.svg',
            description:
              'Your Insurance policy will be issued and sent to you within the next 24 working hours.',
          },
        ],
      };
    default:
      return {
        title: 'Next Steps',
        msg: [
          {
            logo: 'https://cdn.policybazaar.ae/pbuae/images/icon-dial.svg',
            description: 'Our team will be in touch with you',
          },
        ],
      };
  }
};
