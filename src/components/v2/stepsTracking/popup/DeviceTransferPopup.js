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

const DeviceTransferPopup = ({
  visible,
  onClose,
  onForceTransfer,
  isLoading = false,
}) => {
  const styles = createStyles();

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={() => onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.popupContainer}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <MaterialIcons name="warning" size={32} color={styles.warningIconColor} />
            </View>
            <Text style={styles.title}>Device Transfer Required</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.message}>
              Already enrolled on a different device.
            </Text>
            <Text style={styles.subMessage}>
              You can transfer your campaign participation to this device, but you'll lose access on your previous device.
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
              disabled={isLoading}
            >
              <Text style={styles.cancelButtonText}>Close</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.transferButton]}
              onPress={onForceTransfer}
              disabled={isLoading}
            >
              {isLoading ? (
                <Text style={styles.transferButtonText}>Transferring...</Text>
              ) : (
                <Text style={styles.transferButtonText}>Transfer to This Device</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeviceTransferPopup;

