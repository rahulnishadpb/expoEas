import React, { useMemo } from "react";
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/FontAwesome';
import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import createStyles from './style';
import { useNavigation } from "@react-navigation/native";
import RouteKeys from "../../../../../../../utilities/keys/RouteKeys";

const EligiblePopup = ( props ) => {
  const { productID, onClose } = props;
  const styles = useMemo(() => createStyles(), []);
  const navigation = useNavigation();

  const redirectToQuotePage = () => {
    navigation.navigate(RouteKeys.PB_TABS);
    onClose();
  }
  
  return (
    <Modal
      transparent={true}
      visible={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.popUpOverlay}>
        <View style={styles.popUpInner}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Icon name="close" size={12} color={styles.closeIconColor} />
          </TouchableOpacity>
          <View style={styles.popUpContent}>
            <Icon name="exclamation-triangle" size={40} color={styles.warningIconColor} />
            <Text style={styles.heading}>
              {`Oops! You are not eligible for this ${productID === COUNTRY_PRODUCT_IDS.PRODUCT_ID_7 ? 'card' : 'plan'}`}
            </Text>
            <Text style={styles.description}>Our team will contact you soon</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={redirectToQuotePage}>
              <Text style={styles.buttonText}>Go to Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  )
}

export default EligiblePopup