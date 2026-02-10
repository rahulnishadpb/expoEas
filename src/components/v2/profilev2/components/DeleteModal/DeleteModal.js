import React, {useMemo} from 'react';
import {View, Text, TouchableOpacity, Modal, ActivityIndicator} from 'react-native';
import getColors from '../../../../../utilities/Color';
import createStyles from './styles';

const DeleteModal = ({
  visible,
  onClose,
  onConfirm,
  loading = false,
  type = 'mobile', // 'mobile' or 'email'
}) => {
  const Colors = getColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);

  const isMobile = type === 'mobile';
  const title = isMobile ? 'Delete Mobile Number' : 'Delete Email';
  const description = 'This action cannot be undone.';

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Title */}
          <Text style={styles.modalTitle}>{title}</Text>

          {/* Description */}
          <Text style={styles.modalDescription}>{description}</Text>

          {/* Confirm Button */}
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={onConfirm}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={styles.confirmButtonText}>Confirm</Text>
            )}
          </TouchableOpacity>

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
            disabled={loading}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteModal;

