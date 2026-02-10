import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, ScrollView } from 'react-native';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import { styles } from './CarFeaturesStyle';

/**
 * Component for showing features on mobile.
 *
 * @component
 * @FeaturesAndOffers
 * return (
 *   features and offers
 * )
 */
const CarFeatures = ({ features, planId }) => {
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  /**
   * renderFeatures functions show first feature and provide option to show more
   * @variable {showAllFeatures} - controls visibility of all features
   */
  const renderFeatures = () => {
    return (
      <View>
        <View style={styles.featureHeader}>
          <View style={styles.featureTitleContainer}>
            <CustomImage
              source={{ uri: 'https://cdnqa.policybazaar.ae/quote/new/src/assets/images/icon-feature.svg' }}
              style={styles.featureIcon}
              resizeMode="contain"
            />
            <Text style={[styles.featureTitle ]}>Features: {features[0]?.description}</Text>
          </View>
          {features?.length > 1 && (
            <TouchableOpacity
              style={styles.moreButton}
              onPress={() => setShowAllFeatures(true)}
              activeOpacity={0.7}
            >
              <Text style={styles.moreButtonText}>More</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Modal to show all features */}
        <Modal
          visible={showAllFeatures}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowAllFeatures(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>All Features</Text>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setShowAllFeatures(false)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalBody}>
                {features.map((feature) => (
                  <View key={feature.id} style={styles.featureItem}>
                    <Text style={styles.featureItemText}>{feature.description}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    );
  };

  return features?.length ? (
    <View style={styles.featureOptionsContainer}>
      {renderFeatures()}
    </View>
  ) : null;
};

export default CarFeatures;
