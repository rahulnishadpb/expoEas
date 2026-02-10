import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { ClaimAssuranceData } from './ClaimAssuranceData';
import { styles } from './ClaimAssuranceStyle';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';

const CLAIM_ASSURANCE_ICON = 'https://cdn.policybazaar.ae/pbuae/images/claim-icon-1.png';

function ClaimAssurance({ quote }) {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <View>
      <TouchableOpacity
        onPress={openModal}
        activeOpacity={0.7}
      >
        <LinearGradient
          colors={['rgba(78,171,215,0)', 'rgba(121,153,228,0.164)', 'rgba(121,153,228,0.252)']}
          locations={[0, 0.5048, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.claimBadge}
        >
          <CustomImage
            source={{ uri: 'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/claim-assurance-mweb.svg' }}
            style={styles.badgeIcon}
          />
          <Text style={styles.claimBText}>Claim Assurance</Text>
        </LinearGradient>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.claimModal}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            activeOpacity={1}
            onPress={closeModal}
          />
          <View style={styles.claimModalMain}>
            <View style={styles.clmTopBlock}>
              <Image
                source={{ uri: CLAIM_ASSURANCE_ICON }}
                style={styles.floatingImage}
                resizeMode="contain"
              />
              <TouchableOpacity
                style={styles.closeButton}
                onPress={closeModal}
                activeOpacity={0.7}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.claimModalHeader}>
              <Text style={styles.claimHeaderText}>
                Car claims assurance program offerings
              </Text>
            </View>

            <ScrollView
              style={styles.claimModalBody}
              showsVerticalScrollIndicator={false}
            >
              <View style={styles.claimModalUl}>
                {ClaimAssuranceData.map((claim, index) => (
                  <View key={index} style={styles.claimModalLi}>
                    <View style={styles.claimLogoBox}>
                      <CustomImage
                        source={claim.imgSrc}
                        style={styles.claimImage}
                      />
                    </View>
                    <View style={styles.claimLeftContent}>
                      <Text style={styles.claimMdTitle}>{claim?.title}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
}

export default ClaimAssurance;
