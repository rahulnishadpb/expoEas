import React, { useEffect, useState } from 'react';
import { View, Image, Text, TouchableOpacity, Modal, ScrollView, Linking, Alert } from 'react-native';
import iconPbAdvantage from '../../../assets/term/pb-advantage-logo.png';
import { getAdvantageList, getPBAdvantageHeader } from '../../../utilities/QuoteUtils.js';
import StorageUtils from '../../../utilities/StorageUtils';
import styles from './PBAdvantageBannerStyle';

function PBAdvantageBanner(props) {
  const [optionItems, setOptionItems] = React.useState([]);
  const [headerTitle, setHeaderTitle] = React.useState(null);

  useEffect(() => {
    setOptionItems(getAdvantageList[props?.countryProductId]);
    setHeaderTitle(getPBAdvantageHeader[props?.countryProductId]);
  }, [props?.countryProductId]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const PB_ADVANTAGE_MODAL_KEY = 'PB_ADVANTAGE_MODAL_VIEWED';

  useEffect(() => {
    // Check if modal was previously viewed
    const checkModalViewed = () => {
      StorageUtils.getDataFromStorage(PB_ADVANTAGE_MODAL_KEY);
      // If not viewed, you could auto-open it here if needed
    };
    checkModalViewed();
  }, []);

  const openModal = () => {
    setIsModalOpen(true);
    // Store in memory that modal was opened
    StorageUtils.saveDataToStorage(PB_ADVANTAGE_MODAL_KEY, 'true', 525600); // Store for 1 year
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const handleCardPress = async () => {
    if (props?.cdnUrl) {
      try {
        const supported = await Linking.canOpenURL(props.cdnUrl);
        if (supported) {
          await Linking.openURL(props.cdnUrl);
        } else {
          Alert.alert('Error', 'Cannot open this link');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to open link');
      }
    }
  };

  const renderHtmlContent = (htmlString) => {
    return htmlString?.replace(/<[^>]*>/g, '') || '';
  };

  const visibleItems = optionItems?.slice(0, props.countryProductId === 2 ? 2 : 3);

  return (
    <>
      <TouchableOpacity
        style={styles.card}
        onPress={handleCardPress}
        activeOpacity={0.9}
      >
          {/* Header Section with Title and Badge */}
          <View style={styles.headerSection}>
            {headerTitle ? (
              <View style={styles.titleContainer}>
                <Text style={styles.headerTitle}>
                  {renderHtmlContent(headerTitle)}
                </Text>
              </View>
            ) : null}
            <View style={styles.badgeContainer}>
              <Image source={iconPbAdvantage} style={styles.logo} resizeMode="contain" />
            </View>
          </View>

          {/* Bulleted List */}
          <View style={styles.listContainer}>
            {visibleItems?.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <View style={styles.bullet} />
                <View style={styles.listItemContent}>
                  <Text style={styles.itemTitle}>
                    {renderHtmlContent(item.title)}
                  </Text>
                  {item.subtitle && (
                    <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                  )}
                </View>
              </View>
            ))}
          </View>

          {/* View More Button - Centered */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.viewMoreButton}
              onPress={openModal}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>View More</Text>
              <Text style={styles.chevronIcon}>›</Text>
            </TouchableOpacity>
          </View>

          {/* TnC Link - Bottom Right */}
          <View style={styles.tncContainer}>
            <Text style={styles.tncText}>*Click for TnC</Text>
          </View>
      </TouchableOpacity>

      {/* Modal Content - Slides from Bottom */}
      <Modal
        visible={isModalOpen}
        transparent={true}
        animationType="slide"
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            onPress={closeModal}
            activeOpacity={1}
          />
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={closeModal}
              activeOpacity={0.8}
            >
              {/* <Text style={styles.closeButtonText}>×</Text> */}
            </TouchableOpacity>

            {/* Header with Title and Logo */}
            <View style={styles.modalHeaderSection}>
              {headerTitle ? (
                <View style={styles.modalTitleContainer}>
                  <Text style={styles.modalHeaderTitle}>
                    {renderHtmlContent(headerTitle)}
                  </Text>
                </View>
              ) : null}
              <View style={styles.modalBadgeContainer}>
                <Image source={iconPbAdvantage} style={styles.modalLogo} resizeMode="contain" />
              </View>
            </View>

            {/* Benefits List */}
            <ScrollView
              style={styles.modalListContainer}
              contentContainerStyle={styles.modalListContent}
              showsVerticalScrollIndicator={false}
            >
              {optionItems?.map((item, index) => (
                <View key={index} style={styles.modalListItem}>
                  <View style={styles.modalBullet} />
                  <View style={styles.modalListItemContent}>
                    <Text style={styles.modalItemTitle}>
                      {renderHtmlContent(item.title)}
                    </Text>
                    {item.subtitle && (
                      <Text style={styles.modalItemSubtitle}>{item.subtitle}</Text>
                    )}
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Concluding Statement */}
            <View style={styles.modalStatementContainer}>
              <Text style={styles.modalStatementText}>
                Drive worry-free with exclusive perks!
              </Text>
            </View>

            {/* TnC Footer */}
            <View style={styles.modalTncContainer}>
              <Text style={styles.modalTncText}>*TnC apply</Text>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

export default PBAdvantageBanner;
