import React, { useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useSelector } from 'react-redux';
import { openUrl } from '../../../lib/utils';
import createStyles from './style';

const FallbackAlertPopup = ({ fallbackData, onClose, getPlanApi }) => {
  const { enquiryData = [] } = useSelector((state) => state.enquiry);
  const styles = useMemo(() => createStyles(), []);
  
  const enquiry = enquiryData?.[0];

  const { message, url, subType, quotesUrl } = fallbackData?.fallbackData || {};

  const fallbackMessage = message
    ? message
    : global?.isTermJourney
    ? 'Basis your medical declarations, your case will be forwarded to the insurance company for further processing.'
    : 'Basis the information provided by you the insurer would require additional information for issuance of your policy.';

  const handleRedirect = (url) => {
    if (url) {
      openUrl(url, false);
    }
  };

  const callUserSelectionApi = async () => {
    onClose(null);
    await getPlanApi(enquiry);
  };

  return (
    <Modal transparent animationType="fade" visible>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.header}>
            <FontAwesome name="exclamation-triangle" size={24} color={styles.warningIconColor} />
            <Text style={styles.alertTitle}>Alert</Text>
          </View>
          <View style={styles.content}>
            <Text style={styles.messageText}>{fallbackMessage}</Text>
            <View style={styles.buttonGroup}>
              {quotesUrl && (
                <TouchableOpacity
                  style={[styles.button, styles.outlineButton]}
                  onPress={() => handleRedirect(quotesUrl)}
                >
                  <Text style={styles.outlineText}>Go back to quotes</Text>
                </TouchableOpacity>
              )}
              <TouchableOpacity
                style={[styles.button, styles.fillButton]}
                onPress={callUserSelectionApi}
              >
                <Text style={styles.fillText}>Continue</Text>
              </TouchableOpacity>
            </View>
            {subType === 'CAR_DETAILS_CHANGE_BASED_ON_CHASSIS' && (
              <TouchableOpacity
                onPress={() => onClose(null, 'chassisNumber')}
              >
                <Text style={styles.reenterText}>Re-enter the chassis number</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default FallbackAlertPopup;
