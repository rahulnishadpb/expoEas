import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import Icon from 'react-native-vector-icons/FontAwesome';
import { COUNTRY_PRODUCT_IDS } from '../../../lib/constant';
import createStyles from './style';

function MafConfirmation( { closeModal, onProceed, countryProductId } ) {
  const styles = createStyles();

  const illustrationName = countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_3 || countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5 ? 'MAF' : 'illustration';
  
  return (
    <Modal
      transparent={true}
      visible={true}
      animationType="fade"
      onRequestClose={() => closeModal(false)}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.headerTitle}>Confirmation</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => closeModal(false)}
            >
              <Icon name="close" size={12} color="#000000" />
            </TouchableOpacity>
          </View>
          <View style={styles.modalBody}>
            <Text style={styles.bodyText}>
              You have made changes in your details that will generate{' '}
              <Text style={styles.boldText}>
                a new {illustrationName}. Do you want to proceed?
              </Text>
            </Text>
            <View style={styles.bodyFooter}>
              <TouchableOpacity
                style={[styles.button, styles.buttonOutline]}
                onPress={() => onProceed(false)}>
                <Text style={styles.buttonOutlineText}>Proceed without changes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.buttonFilled]}
                onPress={() => onProceed(true)}>
                <Text style={styles.buttonFilledText}>Proceed with changes</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

export default MafConfirmation