import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import EventBus from '../../EventBus';
import { useNavigation } from '@react-navigation/native';
import StorageUtils from '../utilities/StorageUtils';
import { useDispatch } from 'react-redux';
import store from '../../store';

const EventWrapper = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [modalVisible, setModalVisible] = useState(false);
  const [pendingRedirect, setPendingRedirect] = useState(false);

  useEffect(() => {
    const listener = async (newUserId) => {
      setModalVisible(true);
      setPendingRedirect(true);
    };
    EventBus.once('UserIdChanged', listener);
    return () => {
      EventBus.removeListener('UserIdChanged', listener);
    };
  }, []);

  const handleOkPress = async () => {
    setModalVisible(false);
    if (pendingRedirect) {
      setPendingRedirect(false);
      StorageUtils.validateLogoutRedirection(dispatch, navigation, store);
    }
  };

  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="fade"
      onRequestClose={() => {}}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.title}>Verification Required</Text>
          <Text style={styles.message}>
            It looks like you’ve used a different number. Please verify to proceed.
          </Text>
          <TouchableOpacity style={styles.okButton} onPress={handleOkPress}>
            <Text style={styles.okButtonText}>OK</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default EventWrapper;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#00000099',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    width: '80%',
    alignItems: 'center',
    elevation: 5,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  okButton: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 6,
  },
  okButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
});
