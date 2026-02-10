import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Platform,
  Linking,
} from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import createStyles from './styles';

const PermissionPopup = ({
  visible,
  onClose,
  onRequestPermission,
}) => {
  const styles = createStyles();
  const isIOS = Platform.OS === 'ios';

  const handleOpenSettings = () => {
    if (isIOS) {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
    onClose();
  };

  const handleRequestPermission = () => {
    onRequestPermission?.();
    onClose();
  };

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
            <View style={[styles.iconContainer, styles.permissionIconContainer]}>
              <MaterialIcons name="directions-walk" size={32} color={styles.permissionIconColor} />
            </View>
            <Text style={styles.title}>Permission Required</Text>
          </View>

          <View style={styles.content}>
            <Text style={styles.message}>
              {isIOS
                ? 'Allow access to Apple Health to track your steps and earn coins!'
                : 'Allow access to Health Connect to track your steps and earn coins!'}
            </Text>
            <Text style={styles.subMessage}>
              We need permission to read your step count data. Your health data stays on your device and is only used to track your daily steps.
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onClose}
            >
              <Text style={styles.cancelButtonText}>Not Now</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.permissionButton]}
              onPress={handleRequestPermission}
            >
              <Text style={styles.permissionButtonText}>Grant Permission</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.settingsLink}
            onPress={handleOpenSettings}
          >
            <MaterialIcons name="settings" size={16} color={styles.settingsLinkColor} />
            <Text style={styles.settingsLinkText}>Open Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default PermissionPopup;

