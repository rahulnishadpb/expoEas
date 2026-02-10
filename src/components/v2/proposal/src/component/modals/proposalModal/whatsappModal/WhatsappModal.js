import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { differenceInDays, format } from 'date-fns';
import { useDispatch } from 'react-redux';
import { submitWhatsappResponse } from '../../../../services/common.service';
import { addEnquiryToStore } from '../../../../store/reducers/enquiry.reducer';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import createStyles from './style';
import store from '../../../../../../../../../store';
import StorageUtils from '../../../../../../../../utilities/StorageUtils';
import StorageKeys from '../../../../../../../../utilities/keys/StorageKeys';

const WhatsappModal = ({ enquiryDatum }) => {
  const dispatch = useDispatch();
  const [isPopup, setIsPopup] = useState(false);
  const styles = createStyles();

  useEffect(() => {
    updateTimeStamp();
  }, []);

  const openPopupAfter15Seconds = () => {
    setTimeout(() => {
      setIsPopup(true);
    }, 15000);
  };

  const updateTimeStamp = async () => {
    const lastPopupShownTimestamp = StorageUtils.getDataFromStorage(StorageKeys.WHATSAPP_TIME_STAMP);;
    if (lastPopupShownTimestamp) {
      try {
        if (differenceInDays(new Date(), new Date(lastPopupShownTimestamp)) >= 1) {
          openPopupAfter15Seconds();
        }
      } catch (e) {
        console.error(e);
      }
    } else {
      openPopupAfter15Seconds();
    }
  };

  const handleWhatsappBtn = async (value) => {
    try {
      const payload = { isWhatsappEnable: value };
      const enquiryID = store.getState().enquiry.enquiryID;
      await submitWhatsappResponse(payload);
      StorageUtils.saveDataToStorage(StorageKeys.WHATSAPP_TIME_STAMP, format(new Date(), 'yyyy-MM-dd HH:mm:ss'))

      const updatedEnquiry = enquiryDatum.map((item) =>
        item.enquiryId === enquiryID ? { ...item, isWhatsappEnabled: 0 } : item
      );
      setIsPopup(false);
      dispatch(addEnquiryToStore(updatedEnquiry));
    } catch (e) {
      console.log('Error in handleWhatsappBtn', e);
    }
  };

  return (
    <Modal visible={isPopup} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <View style={styles.iconContainer}>
            <FontAwesome name="whatsapp" size={33} color="#25D366" />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.infoText}>
              Now get instant assistance with all your banking and insurance needs directly on
              WhatsApp.
            </Text>
            <Text style={styles.infoText}>Get all the updates and your questions answered.</Text>
          </View>
          <View style={styles.activateContainer}>
            <Text style={styles.activateTitle}>Would you like to activate this service?</Text>
            <View style={styles.buttonGroup}>
              <TouchableOpacity
                style={[styles.button, styles.btnPrimary]}
                onPress={() => handleWhatsappBtn(1)}
              >
                <Text style={styles.btnPrimaryText}>Yes</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.button, styles.btnOutline]}
                onPress={() => handleWhatsappBtn(0)}
              >
                <Text style={styles.btnOutlineText}>No</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default WhatsappModal;
