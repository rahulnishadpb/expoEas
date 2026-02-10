import React from 'react';
import { View, Text, TouchableOpacity, Linking } from 'react-native';
import { styles } from './FallbackPlanPopupStyle';
import Strings from '../../../../utilities/Strings';
import GenericPopup from '../../genericPopup/GenericPopup';
/**
 * Will show when plan has fallback url
 * @param {*} props
 */
const FallbackPlanPopup = props => {
  let message = '';
  if (props.fallbackPopupUrl?.config?.message) {
      message = props.fallbackPopupUrl?.config?.message;
  }

  const Content = () => {
     return (
        <View style={styles.fallbackMainBody}>
          <View style={styles.fallbackHeader}>
              <Text style={styles.fallbackHeaderText}>
                {Strings.PLAN_FALLBACK_TITLE}
              </Text>
          </View>
          <View style={styles.fallbackBody}>
              <Text style={styles.fallbackTitle}>{message || Strings.BODY_TITLE}</Text>
              <View style={styles.fallbackFooter}>
                <TouchableOpacity 
                  style={styles.btnClick}
                  onPress={onPress}
                  activeOpacity={0.7}
                >
                  <Text style={styles.btnClickText}>Continue to fill in the details</Text>
                </TouchableOpacity>
              </View> 
          </View>
        </View>
     );
  }
 return (
  <GenericPopup from='fallback' content={<Content/>} countryProductId={props.countryProductId}/>
 )

  /**
   * Handle fallback
   */
  function onPress() {
    if (props.fallbackPopupUrl?.type == 'POPUP' && props.fallbackPopupUrl?.config?.url) {
      // For React Native, use Linking to open URLs
      Linking.openURL(props.fallbackPopupUrl?.config?.url);
    } else if(props.handleFallback) {
      props.handleFallback(props.fallbackPopupUrl);
    }
  }
};
export default FallbackPlanPopup;
