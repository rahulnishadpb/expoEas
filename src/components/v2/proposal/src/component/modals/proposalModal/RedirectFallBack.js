import React, { useEffect, useState, useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Dimensions
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { strings } from '../../../lib/string';
import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import { openUrl } from '../../../lib/utils';
import { SvgUri } from 'react-native-svg';
import URLUtils from '../../../../../../../utilities/URLUtils';
import { useNavigation } from '@react-navigation/native';
import AppNav from '../../../../../../../config/AppNav';
import { addFallBackPlan } from '../../../store/reducers/enquiry.reducer';
import createStyles from './style';

const RedirectTypeFallback = ({ data }) => {
  const navigation = useNavigation();
  const { countryProductID } = useSelector(state => state.enquiry);
  const styles = useMemo(() => createStyles(), []);
  
  const [visibleState, setVisibleState] = useState(true);
  const dispatch = useDispatch();

  let message = '';
  if (data?.config?.message || data.fallbackData?.config?.message) {
    message = data?.config?.message || data.fallbackData.config.message;
  }

  let Msg =
    message ||
    (data.fallbackName !== 'enquiry'
      ? countryProductID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
        ? strings.PLAN_FALLBACK_TITLE_TERM
        : strings.PLAN_FALLBACK_TITLE
      : null);


  function onPress() {
    dispatch(addFallBackPlan(null));
    setVisibleState(false);
    let url = data?.config?.url || data.fallbackData?.config?.url;
    URLUtils.validateDeepLinkingRedirection(
      navigation,
      AppNav,
      url,
      false,
    );
  }

  if ( data.fallbackName === 'enquiry' && data.fallbackData?.config?.url && !Msg) {
    dispatch(addFallBackPlan(null));
    URLUtils.validateDeepLinkingRedirection(
      navigation,
      AppNav,
      data.fallbackData.config.url,
      false,
    );
    
    return null;
  }

  return (
    <Modal visible={visibleState} transparent animationType="fade">
      <View style={styles.redirectOverlay}>
        <View style={styles.redirectContainer}>
          <View style={styles.redirectContent}>
            <Text style={styles.redirectMessage}>{Msg}</Text>
            <View style={styles.redirectButtonRow}>
              <TouchableOpacity style={styles.redirectButton} onPress={onPress}>
                <Text style={styles.redirectButtonText}>PROCEED</Text>
                <Icon name="arrow-forward" size={18} color={styles.redirectIconColor} />
              </TouchableOpacity>
              <View>
                <SvgUri uri={'https://cdn.policybazaar.ae/proposal/new/static/media/show-doc-summary.4d1ea219b8d4ed584b2fde61d7757170.svg'} height={110} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default RedirectTypeFallback;
