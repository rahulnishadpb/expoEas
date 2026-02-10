import React, { useEffect, useMemo, useState } from 'react';
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';
import { config } from '../../../../config';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import { NETWORK_CONTACT, TWENTY_FOUR_HOURS } from '../../../../lib/constant';
import { openUrl } from '../../../../lib/utils';
import { getTatStatus } from '../../../../services/common.service';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { SvgUri } from 'react-native-svg';
import createStyles from './style';

const DOWNLOAD_URL = 'https://ddec1-0-en-ctp.trendmicro.com/wis/clicktime/v1/query?url=https%3a%2f%2fnch.mobi%2f3vT3iLo&umid=75d6b190-2622-4fba-95eb-e0c2867db764&auth=63b03a9283e9a16021be6e6be7deb29b525e608c-15807af2d66c11f8ccaf1c7ebb097563f95c1aa1';
const RAISE_QUERY_URL = 'https://bit.ly/3TmQGFC';


function HealthNextStep({ features, sourceId }) {
  const [tatData, setTatData] = useState('');
  const [hasServerError, setHasServerError] = useState(false);
  const styles = useMemo(() => createStyles(), []);

  const { data = [] } = useQuery({
    queryKey: ['tatData'],
    queryFn: () => getTatStatus(),
    staleTime: TWENTY_FOUR_HOURS,
    enabled: !hasServerError,
    onError: (error) => {
      if (error.response && error.response.status >= 500) {
        console.error('Server error:', error);
        setHasServerError(true);
      }
    },
  });

  useEffect(() => {
    if (data?.success?.tat) {
      setTatData(data.success.tat);
    }
  },
    [data]
  );

  const network = useMemo(() => {
    let contact = '';
    const foundFeature = features?.find(feature => {
      return Object.keys(NETWORK_CONTACT).some(name => {
        const check = feature?.title.toUpperCase().includes(name);
        if (check) {
          contact = NETWORK_CONTACT[name];
        }
        return check;
      });
    });

    return { name: foundFeature?.title, contact };
  }, [features]);

  const showTPA = !!(network?.name && network?.contact);

  const networkCareMsg =
    !!(network?.name?.includes('NEXTCARE') ||
      network.name === 'Network - PCP C/RN3');
  return (
    <View style={styles.container}>
      {/* Next Steps Card */}
      <View style={styles.cardNextContainer}>
        <View style={styles.cardNextTitle}>
          <Text style={styles.nextStepsTitle}>Next Steps:</Text>
          <MaterialIcons name="keyboard-arrow-down" size={24} color={styles.downArrowColor} style={styles.downArrow} />
        </View>

        {/* Verification Call Item */}
        <View style={styles.cardNextItems}>
          <SvgUri
            uri="https://cdnqa.policybazaar.ae/proposal/new/static/media/icon-global.be6b7961c59147ae241c.svg"
            width={24}
            height={24}
            style={styles.verificationIcon}
          />
          <Text style={styles.cardNextText}>
            You will receive a verification call within 24 hours post submission of required documents.
          </Text>
        </View>

        {/* Policy Issuance Item */}
        {tatData && (
          <View style={styles.cardNextItems}>
            <SvgUri
              uri="https://cdnqa.policybazaar.ae/proposal/new/static/media/icon-document-safe.744359bfa1f669250cd7.svg"
              width={24}
              height={24}
              style={styles.policyIcon}
            />
            <View style={styles.flexOne}>
              <Text style={styles.cardNextText}>
                Your insurance policy will be issued & activated as per below timeline
              </Text>
              <View style={styles.smallListText}>
                <View style={styles.bulletPoint} />
                <Text style={styles.smallListTextContent}>
                  Policy issuance & activation: {tatData} post receiving all the required documents
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* View Policy Copy Item */}
        <View style={styles.cardNextItems}>
          <SvgUri
            uri="https://cdnqa.policybazaar.ae/proposal/new/static/media/icon-document-safe.744359bfa1f669250cd7.svg"
            width={24}
            height={24}
            style={styles.viewPolicyIcon}
          />
          <View style={styles.flexOne}>
            <Text style={styles.cardNextText}>
              To view the policy copy, login to{' '}
              <TouchableOpacity onPress={() => openUrl(config.ADMIN_PANEL, true)}>
                <Text style={styles.myAccountLink}>My Account</Text>
              </TouchableOpacity>
              .{' '}
              <Text style={styles.italicText}>Click on Policies &gt; Download Policy</Text>
            </Text>
          </View>
        </View>

        {/* Delay/Additional Details Item */}
        <View style={styles.cardNextItems}>
          <SvgUri
            uri="https://cdnqa.policybazaar.ae/proposal/new/static/media/icon-time.e36dc6ef33a3993b6506.svg"
            width={24}
            height={24}
            style={styles.delayIcon}
          />
          <Text style={styles.cardNextText}>
            In case there is a delay due to any exception or need for any additional details, our team will get in touch with you. You can also reach us on
          </Text>
        </View>
      </View>

      {/* Policybazaar Contact Card */}
      <View style={styles.cardQueryContainer}>
        <Text style={styles.policybazaarTitle}>{`${config.DOMAIN_NAME}:`}</Text>
        <View style={styles.cardQueryFlex}>
          <View style={styles.cardQueryInner}>
            <View style={styles.cardQueryInnerItems}>
                <FontAwesome name="whatsapp" size={24} color={styles.whatsappIconColor} />
              <View style={styles.cardQueryDetails}>
                <View style={styles.cardQueryTitle}>
                  <Text style={styles.cardQueryTitleText}>WhatsApp</Text>
                </View>
                <TouchableOpacity
                  onPress={() => openUrl(`https://wa.me/${config.whatsappNumber}?text=Hi,%20I%20need%20to%20consult%20an%20expert%20to%20select%20the%20plan/%20option%20best%20suited%20for%20my%20requirement.`, true)}>
                  <View style={styles.cardQuerySubTitle}>
                    <Text style={styles.cardQuerySubTitleText}>{config.whatsappNumberText}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.cardQueryInner}>
            <View style={styles.cardQueryInnerItems}>
              <Feather name="phone" size={24} color={styles.phoneIconColor} />
              <View style={styles.cardQueryDetails}>
                <View style={styles.cardQueryTitle}>
                  <Text style={styles.cardQueryTitleText}>Phone</Text>
                </View>
                <TouchableOpacity onPress={() => openUrl('tel:800800001', true)}>
                  <View style={styles.cardQuerySubTitle}>
                    <Text style={styles.cardQuerySubTitleText}>{config.ContactNumber}</Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.cardQueryInner}>
            <View style={styles.cardQueryInnerItems}>
              <Feather name="help-circle" size={24} color={styles.helpIconColor} />
              {![14, 16].includes(sourceId) && (
                <View style={styles.cardQueryDetails}>
                  <View style={styles.cardQueryTitle}>
                    <Text style={styles.cardQueryTitleText}>Raise your query</Text>
                  </View>
                  <TouchableOpacity onPress={() => openUrl(RAISE_QUERY_URL, true)}>
                    <View style={styles.cardQuerySubTitle}>
                      <Text style={styles.cardQuerySubTitleText}>here</Text>
                    </View>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>

      {/* TPA Note */}
      {showTPA && (
        <View style={styles.noteContainer}>
          <Text style={styles.noteText}>
            Once your policy certificate is issued and you have any concern regarding your e card, claim approvals or reimbursements please contact us or you can reach out to your TPA
          </Text>
        </View>
      )}

      {/* TPA Details Card */}
      {showTPA && (
        <View style={styles.cardNetworkContainer}>
          <View style={styles.cardNetworkContainerInner}>
            <View style={styles.cardNetworkTitle}>
              <Text style={styles.cardNetworkTitleText}>TPA: </Text>
              <Text style={styles.cardNetworkTitleTextBold}>{network.name}</Text>
            </View>
          </View>
          <View style={styles.separatorLine} />
          <View style={[styles.cardNetworkContainerInner, styles.cardNetworkContainerInnerLast]}>
            <View style={styles.cardNetworkTitle}>
              <Text style={styles.cardNetworkTitleText}>Contact Number: </Text>
              <TouchableOpacity onPress={() => openUrl(`tel:${network.contact}`, true)}>
                <Text style={styles.cardNetworkTitleTextLink}>{network.contact}</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}

      {/* Mobile App Card */}
      {networkCareMsg && (
        <View style={styles.cardMobileApp}>
          <Image
            source={{ uri: 'https://cdn.policybazaar.ae/pbuae/images/mynextcare-mobile-app.png' }}
            style={[styles.mobileAppIcon, { width: 46, height: 46 }]}
            resizeMode="contain"
          />
          <View style={styles.cardAppTitle}>
            <Text style={styles.appTitleText}>MyNextcare app</Text>
            <Text style={styles.appDescriptionText}>
              is available on the App Store, Google Play Store & Huawei App Gallery.{' '}
            </Text>
            <TouchableOpacity
              style={styles.downloadButton}
              onPress={() => openUrl(DOWNLOAD_URL, true)}>
              <Text style={styles.downloadButtonText}>Download</Text>
            </TouchableOpacity>
            <Text style={styles.appDescriptionText}>it today, and start using your health services now.</Text>
          </View>
        </View>
      )}
    </View>
  );
}

export default HealthNextStep;
