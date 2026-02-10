import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import RouteKeys, {TabKeys} from '../../../utilities/keys/RouteKeys';

const LoginRequiredPopup = ({ visible, onClose, text1 = 'Go to Login', text2 = 'Go to Home' }) => {
  const navigation = useNavigation();

  const handleGoToLogin = () => {
    onClose(); // Close the popup
    navigation.navigate(RouteKeys.LOGIN, {
        backBtn: true
    }); // Navigate to Login screen
  };

  const gotoHome = () => {
    onClose();
    if (text2 === 'Close') {
      return;
    }
    navigation.navigate(RouteKeys.PB_TABS, {
      screen: TabKeys.HOME,
    });
  }

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <Text style={styles.title}>Login Required</Text>
          <Text style={styles.message}>You need to log in to perform this action.</Text>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.loginButton} onPress={handleGoToLogin}>
              <Text style={styles.buttonText}>{text1}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.cancelButton} onPress={gotoHome}>
              <Text style={styles.buttonText}>{text2}</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  popup: {
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  message: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  loginButton: {
    flex: 1,
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginRight: 5,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#6c757d',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginLeft: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default LoginRequiredPopup;
