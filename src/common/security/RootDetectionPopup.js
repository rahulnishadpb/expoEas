import React from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { exitApp } from '@logicwind/react-native-exit-app';

const RootDetectionPopup = ({ visible }) => {
  const handleExit = () => {
    if (Platform.OS === 'android') {
      exitApp();
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
    >
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <Text style={styles.title}>Security Alert</Text>
          <Text style={styles.message}>
            This device appears to be rooted.  
            For your security, the application cannot be used on rooted devices.
          </Text>

          <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
            <Text style={styles.exitText}>Exit App</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default RootDetectionPopup;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  popup: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    width: '80%',
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
    marginBottom: 20,
  },
  exitButton: {
    backgroundColor: '#d9534f',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 25,
  },
  exitText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
