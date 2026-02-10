import React, { useState } from 'react';
import { View, Modal, StyleSheet, Pressable, TouchableWithoutFeedback } from 'react-native';
import Otp from '../../otpScreen/Otp';

const OtpCardModal = ({ route, isShowOtpPopup, setIsShowOtpPopup }) => {

  return (
      <Modal
        transparent={true}
        visible={isShowOtpPopup}
        animationType="fade"
        onRequestClose={() => {setIsShowOtpPopup(false);}}
      >
        <Pressable
          style={styles.overlay}
          onPress={() => {
            console.log('Closing modal');
            setIsShowOtpPopup(false);
          }}
        >
          <TouchableWithoutFeedback style={styles.modalContentContainer} >
            <View style={styles.modalContainer}>
              <View style={styles.button}>
                <Otp route={{ params: route }} />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Pressable>
      </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dim background effect
  },
  modalContentContainer: {
    flex: 1,
    maxWidth: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'red',
    borderRadius: 20,
    overflow:'hidden'
  },
  modalContainer: {
    maxWidth: '100%',
    maxHeight: '60%',
    backgroundColor: 'green',
    overflow: 'hidden',
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    borderRadius: 20,
    overflow: 'hidden',
  },
  button: {
    
  },
});

export default OtpCardModal;