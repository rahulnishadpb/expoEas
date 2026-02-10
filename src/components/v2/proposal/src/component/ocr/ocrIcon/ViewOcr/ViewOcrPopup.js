import moment from 'moment';
import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, ScrollView, StyleSheet, Linking } from 'react-native';
import { useQuery } from 'react-query';
import { useSelector } from 'react-redux';
import useOcr from '../../../../hooks/ocr.hook';
import { callCustomerOcrData, callingGetSignedUrl } from '../../../../services/upload.service';
import OcrSkeleton from '../../../skeleton/ocr/OcrSkeleton';
import ViewOcrData from './ViewOcrData';
import getStyles from './style';

const ViewOcrPopup = (props) => {
  const { docType, label, handleClose, sectionId, fieldId } = props;
  const enquiries = useSelector(state => state.enquiry.enquiryData) ?? [];
  const enquiryId = enquiries[0].enquiryId;

  const [loading, setLoading] = useState(true);
  const [processedDatum, setProcessedDatum] = useState([]);

    const {indianIp = null} = useSelector(state => state.enquiry);
    const { isInternalIp } = indianIp;

  const { formatOcrData } = useOcr();

  // Get current styles with theme colors
  const styles = getStyles();

  const { data = [] } = useQuery({
    queryKey: ['fetchOcrData'],
    queryFn: () => callCustomerOcrData({ enquiryId, isInternalIp }),
    onSuccess: (data) => {
      const thirtyDaysAgo = moment().subtract(30, 'days');
      const newOCRData = data?.filter(datum =>
        moment(datum.recievedOn).isAfter(thirtyDaysAgo) &&
        datum.processedData?.[0].typeId === docType
      );
      setProcessedDatum(formatOcrData(newOCRData));
      setLoading(false);
    },
  });

  const viewFile = async (url) => {
    try {
      const data = await callingGetSignedUrl({ url, enquiryId });
            const supported = await Linking.canOpenURL(data.ttlDocUrl);
            if (supported) {
              await Linking.openURL(data.ttlDocUrl);
            } else {
              console.warn('Cannot open URL:', data.ttlDocUrl);
            }
    } catch (e) {
      console.error(e, 'error in fetching signed url');
    }
  };

  return (
    <Modal transparent visible animationType="fade" onRequestClose={handleClose}>
      <View style={styles.overlay}>
        <View style={styles.popup}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{label}</Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Text style={styles.closeIcon}>+</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.body}>
            {loading ? (
              <OcrSkeleton />
            ) : (
              <ViewOcrData
                processedOcrData={processedDatum}
                viewFile={viewFile}
                close={handleClose}
                sectionId={sectionId}
                fieldId={fieldId}
              />
            )}
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ViewOcrPopup;
