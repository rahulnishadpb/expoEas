import React, {useState, useMemo} from 'react';
import {View, Text, TouchableOpacity, Modal} from 'react-native';
import getColors from '../../../../../utilities/Color';
import Strings from '../../../../../utilities/Strings';
import createStyles from './styles';

// Checkbox component
const CheckBox = ({checked, onPress, styles}) => (
  <TouchableOpacity onPress={onPress} style={styles.checkboxContainer}>
    <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
      {checked && <Text style={styles.checkmark}>✓</Text>}
    </View>
  </TouchableOpacity>
);

const SetPrimaryModal = ({
  visible,
  onClose,
  onConfirm,
  type = 'mobile', // 'mobile' or 'email'
}) => {
  const Colors = getColors();
  const styles = useMemo(() => createStyles(Colors), [Colors]);
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleConfirm = () => {
    if (isConfirmed) {
      onConfirm();
      setIsConfirmed(false);
    }
  };

  const handleClose = () => {
    setIsConfirmed(false);
    onClose();
  };

  const isMobile = type === 'mobile';

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleClose}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>

          {/* Title */}
          <Text style={styles.modalTitle}>
            {isMobile
              ? Strings.UPDATE_PRIMARY_MOBILE
              : Strings.UPDATE_PRIMARY_EMAIL}
          </Text>

          {/* Description */}
          <Text style={styles.modalDescription}>
            {isMobile
              ? Strings.UPDATE_PRIMARY_MOBILE_DESC
              : Strings.UPDATE_PRIMARY_EMAIL_DESC}
          </Text>

          {/* Bullet Points */}
          <View style={styles.bulletContainer}>
            <Text style={styles.bulletPoint}>
              •{'  '}
              {isMobile
                ? Strings.PRIMARY_MOBILE_POINT_1
                : Strings.PRIMARY_EMAIL_POINT_1}
            </Text>
            <Text style={styles.bulletPoint}>
              •{'  '}
              {isMobile
                ? Strings.PRIMARY_MOBILE_POINT_2
                : Strings.PRIMARY_EMAIL_POINT_2}
            </Text>
            <Text style={styles.bulletPoint}>
              •{'  '}
              {isMobile
                ? Strings.PRIMARY_MOBILE_POINT_3
                : Strings.PRIMARY_EMAIL_POINT_3}
            </Text>
          </View>

          {/* Separator */}
          <View style={styles.modalSeparator} />

          {/* Checkbox with confirmation text */}
          <View style={styles.confirmationRow}>
            <CheckBox
              checked={isConfirmed}
              onPress={() => setIsConfirmed(!isConfirmed)}
              styles={styles}
            />
            <Text style={styles.confirmationText}>
              {isMobile
                ? Strings.CONFIRM_PRIMARY_MOBILE
                : Strings.CONFIRM_PRIMARY_EMAIL}
            </Text>
          </View>

          {/* Confirm Button */}
          <TouchableOpacity
            style={[
              styles.confirmButton,
              !isConfirmed && styles.confirmButtonDisabled,
            ]}
            onPress={handleConfirm}
            disabled={!isConfirmed}>
            <Text style={styles.confirmButtonText}>{Strings.CONFIRM}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default SetPrimaryModal;
