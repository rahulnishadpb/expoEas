import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useSelector } from 'react-redux';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import createStyles from './styles';

const CampaignNotActivePopup = ({
  visible,
  onClose,
}) => {
  const styles = createStyles();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.popupContainer}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="info" size={32} color={styles.infoIconColor} />
            </View>
            <Text style={styles.title}>Campaign Not Available</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.message}>
              This campaign is currently not active.
            </Text>
            <Text style={styles.subMessage}>
              Please check back later or contact support if you believe this is an error.
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.okButton]}
              onPress={onClose}
            >
              <Text style={styles.okButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CampaignNotActivePopup;
