import React, { useMemo } from 'react';
import {
  Modal,
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import Icon from 'react-native-vector-icons/Feather';
import MemberPremiumInfo from './MemberPremiumInfo';
import createStyles from './style';

const SeeDetailModal = ({visible, onClose}) => {
  const {enquiryData = [], plans = null} = useSelector(state => state.enquiry);
  const styles = useMemo(() => createStyles(), []);
  
  const {membersBreakup = [], payableAmount = null, planId = null} = plans || {};

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.backdrop} onPress={onClose} />
        <View style={styles.modalContainer}>
          <View style={styles.header}>
            <Text style={styles.headerText}>Premium Details</Text>
            <TouchableOpacity onPress={onClose}>
              <Icon name="x" size={24} color={styles.closeIconColor} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.body}>
            {membersBreakup.map((member, index) => {
              const selectedEnquiry = enquiryData?.find(
                item => item.enquiryId === member.enquiryId,
              );
              return (
                <View style={styles.card} key={member.enquiryId}>
                  <Text style={styles.memberHeading}>
                    Member{' '}
                    <Text style={styles.memberHighlight}>
                      {index + 1} {selectedEnquiry?.relationship?.displayName}
                    </Text>
                  </Text>
                  <View style={styles.cardHeader}>
                    <Text style={styles.cardLabel}>Enquiry ID:</Text>
                    <Text style={styles.cardValue}>{member.enquiryId}</Text>
                    <Text style={[styles.cardLabel, styles.cardLabelWithMargin]}>
                      Lead ID:
                    </Text>
                    <Text style={styles.cardValue}>
                      {selectedEnquiry?.pbMatrixLeadId || member.pbMatrixLeadId}
                    </Text>
                  </View>
                  <View style={styles.section}>
                    <MemberPremiumInfo
                      member={member}
                      memberEnquiry={selectedEnquiry}
                      planID={planId}
                    />
                  </View>
                </View>
              );
            })}
          </ScrollView>

          <View style={styles.footer}>
            <Text style={styles.footerLabel}>Amount Payable</Text>
            <Text style={styles.footerAmount}>
              {payableAmount?.unit}
              {payableAmount?.value}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SeeDetailModal;
