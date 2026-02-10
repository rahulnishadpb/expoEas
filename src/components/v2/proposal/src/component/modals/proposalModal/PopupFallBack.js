import React, { useEffect, useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Image,
  ImageBackground,
  ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';

import FallbackAlertPopup from './FallbackAlertPopup';
import PremiumChangePopup from './PremiumChangePopup';

import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import { getSelectedPlans, openUrl, scrollingStatus } from '../../../lib/utils';
import { strings } from '../../../lib/string';

import Icon from 'react-native-vector-icons/FontAwesome';
import createStyles from './style';

const PopupFallback = ({ fallbackData, onClose, getPlanApi, visible }) => {
  const { plans, countryProductId } = useSelector((state) => state.enquiry);
  const styles = useMemo(() => createStyles(), []);

  useEffect(() => {
    scrollingStatus(true);
    return () => scrollingStatus(false);
  }, []);

  const selectedPlan =
    plans && Object.keys(plans)?.length && getSelectedPlans(plans);

  const onProceed = (url) => {
    const redirectUrl =
      url ||
      fallbackData?.config?.url ||
      fallbackData?.fallbackData?.url ||
      fallbackData?.fallbackData?.config?.url;

    if (redirectUrl) {
      openUrl(redirectUrl, false);
    }
  };

  if (fallbackData?.fallbackData?.subType === 'CAR_DETAILS_CHANGE_BASED_ON_CHASSIS') {
    return (
      <FallbackAlertPopup
        fallbackData={fallbackData}
        onClose={onClose}
        getPlanApi={getPlanApi}
        visible={visible}
      />
    );
  }

  if (fallbackData?.fallbackData?.subType === 'PREMIUM_CHANGE_INTIMATION') {
    return (
      <PremiumChangePopup
        fallbackData={fallbackData}
        onClose={onClose}
        handleRedirect={onProceed}
        visible={visible}
      />
    );
  }

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.innerContainer}>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => fallbackData?.isClose && onClose()}
          >
            <Icon name="close" size={20} color={styles.closeIconColor} />
          </TouchableOpacity>

          <ImageBackground
            // source={showDocImg} // TODO RAHUL
            style={styles.background}
            imageStyle={styles.backgroundImage}
          >
            <ScrollView contentContainerStyle={styles.scrollContent}>
              {countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 &&
              selectedPlan?.providerId === 68 ? (
                <TermFallbackPopup onProceed={onProceed} styles={styles} />
              ) : (
                <FallbackPopup
                  msg={
                    fallbackData?.config?.message ||
                    fallbackData?.fallbackData?.message ||
                    fallbackData?.fallbackData?.config?.message
                  }
                  onProceed={onProceed}
                  styles={styles}
                />
              )}
            </ScrollView>
          </ImageBackground>
        </View>
      </View>
    </Modal>
  );
};

const FallbackPopup = ({ msg, onProceed, styles }) => (
  <View style={styles.popupContent}>
    {msg && <Text style={styles.message}>{msg}</Text>}
    <TouchableOpacity style={styles.proceedBtn} onPress={() => onProceed(null)}>
      <Text style={styles.proceedText}>PROCEED</Text>
      <Icon name="arrow-right" size={14} color={styles.arrowIconColor} />
    </TouchableOpacity>
  </View>
);

const TermFallbackPopup = ({ onProceed, styles }) => (
  <View style={styles.popupContent}>
    <Text style={styles.header}>Underwriting Case</Text>
    <Text style={styles.message}>{strings.TERM_FALLBACK_MSG}</Text>
    <TouchableOpacity style={styles.proceedBtn} onPress={() => onProceed(null)}>
      <Text style={styles.proceedText}>PROCEED</Text>
      <Icon name="arrow-right" size={14} color={styles.arrowIconColor} />
    </TouchableOpacity>
  </View>
);

export default PopupFallback;

