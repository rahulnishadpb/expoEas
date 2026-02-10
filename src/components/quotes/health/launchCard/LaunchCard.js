import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, useWindowDimensions } from 'react-native';
import { useSelector } from 'react-redux';
import getColors from '../../../../utilities/Color';
import iconPbAdvantage from '../../../../assets/term/pb-advantage-logo.png';
import createStyles from './LaunchCardStyle';

function LaunchCard() {
  const [isSubItemsVisible, setIsSubItemsVisible] = useState(false);
  const { width } = useWindowDimensions();
  const Colors = getColors();

  const { ipData } = useSelector((state) => state.quotesReducer);
  const { isIndianIp } = ipData || {};

  const toggleSubItemsVisibility = () => {
    setIsSubItemsVisible(!isSubItemsVisible);
  };

  // Data for Non-Indian Users (PB Advantage)
  const pbAdvantageItems = [
    {
      title: 'Auto Recharge',
      description: 'Reinstate your sum insured automatically once a year after it\'s used up.',
    },
    {
      title: 'No Claim Bonus',
      description: 'Earn a 10% annual increase in coverage for every claim-free year, up to 50% of the sum insured.',
    },
    {
      title: '30 Mins Claim Assistance',
      description: 'Get your claim resolved in just 30 minutes with our speedy processing.',
    },
    {
      title: 'Pre-existing condition quotes in under 60 minutes',
      description: 'Get quick insurance quotes for pre-existing conditions within just 60 minutes.',
    },
  ];

  // Data for Indian Users (PB Advantage - NRI)
  const pbAdvantageNriItems = [
    {
      title: 'Auto Recharge',
      description: 'This is a feature which reinstates the sum insured if it is fully exhausted in a policy year due to a claim or multiple claims.',
    },
    {
      title: 'No Claim Bonus',
      description: 'For the first time in the UAE, get rewarded for staying claim-free! Earn a 10% coverage boost annually by avoiding inpatient claims and renewing your policy consistently.',
    },
    {
      title: '30 Mins Claim Assistance',
      description: 'Get assistance with your claims in just 30 minutes with our dedicated claims management team.',
    },
    {
      title: 'Policy Portability to India',
      description: 'Health insurance in India usually has long waiting periods, but with 4 years of continuous UAE coverage, you can easily port your policy.',
    },
    {
      title: 'Free Annual Health Check-up in India',
      description: 'Insured individuals are entitled to a cashless an annual health check-up in India',
    },
    {
      title: 'Cashless In-Patient Claims in India',
      description: 'We offer cashless in-patient services within our network across 400 cities in India!',
    },
    {
      title: 'Pre-Existing Condition Quotes in Under 60 Minutes',
      description: 'With PB Advantage, you can get yours—including coverage for pre-existing conditions—in just 60 minutes!',
    },
  ];

  // Determine items to display based on nationality and visibility state
  const getItemsToDisplay = () => {
    if (isIndianIp) {
      return isSubItemsVisible ? pbAdvantageNriItems : pbAdvantageNriItems.slice(0, 3);
    }
    return pbAdvantageItems;
  };

  const itemsToDisplay = getItemsToDisplay();
  const isMobile = width < 1024;

  const styles = createStyles(Colors);

  const renderItem = (item, index) => {
    // For mobile: show only first 3 items unless expanded
    // For desktop: show all items
    const shouldShow = isMobile ? (index < 3 || isSubItemsVisible) : true;

    if (!shouldShow) {
      return null;
    }

    return (
      <View key={index} style={styles.listItem}>
        <View style={styles.bullet} />
        <View style={styles.listItemContent}>
          <Text style={styles.launchTitle}>{item.title}</Text>
          {isSubItemsVisible && (
            <Text style={styles.launchSubTitle}>{item.description}</Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.cardLaunched}>
        {/* Badge in top right corner */}
        <View style={styles.badgeContainer}>
          <Image
            source={iconPbAdvantage}
            style={styles.badgeImage}
            resizeMode="contain"
          />
        </View>

        {/* List items with bullets */}
        <View style={styles.listContainer}>
          {itemsToDisplay.map((item, index) => renderItem(item, index))}
        </View>

        {/* View More button at bottom left */}
        <TouchableOpacity
          style={styles.button}
          onPress={toggleSubItemsVisibility}
          activeOpacity={0.7}
        >
          <Text style={styles.buttonText}>
            {isSubItemsVisible ? 'View Less' : 'View More'}
          </Text>
          <Text style={styles.chevronIcon}>›</Text>
        </TouchableOpacity>
    </View>
  );
}

export default LaunchCard;
