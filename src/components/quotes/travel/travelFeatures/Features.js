import React, { memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import PlanSelectionProvider from '../../selectionButton/PlanSelectionProvider';
import withPlanDetails from '../../hoc/WithPlanDetails';
import { PLAN_DETAILS } from '../../../../utilities/Constants';
import { styles } from './FeaturesStyle';

const Features = memo((props) => {
  const {
    features,
    tabs,
    showHideDetails,
    planId,
    quote,
  } = props;

  // Split features: left column (first 2), right column (3rd + link)
  const leftFeatures = features.slice(0, 2);
  const rightFeature = features[2];

  return (
    <View style={styles.midTravelGrid}>
      <View style={styles.gridListTravel}>
        <View style={styles.twoColumnContainer}>
          {/* Left Column */}
          <View style={styles.leftColumn}>
            {leftFeatures.map((item, index) => (
              <View key={index} style={styles.travelListing}>
                <Text style={styles.travelTitle}>{item.name}</Text>
                <Text style={styles.travelValue}>
                  {item.value}
                </Text>
              </View>
            ))}
          </View>

          {/* Right Column */}
          <View style={styles.rightColumn}>
            {rightFeature && (
              <View style={styles.travelListing}>
                <Text style={styles.travelTitle}>{rightFeature.name}</Text>
                <Text style={styles.travelValue}>
                  {rightFeature.value}
                </Text>
              </View>
            )}
            {tabs ? (
              <View style={styles.viewFeaturesTravel}>
                <PlanSelectionProvider quote={quote}>
                  <TravelPlanDetails features={features} quote={quote} />
                </PlanSelectionProvider>
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
});

// Travel-specific PlanDetails component with custom UI
const TravelPlanDetailsComponent = ({ features, handleDetailsButtonClick, quote }) => {
  const handlePress = () => {
    if (handleDetailsButtonClick) {
      handleDetailsButtonClick(quote, PLAN_DETAILS);
    }
  };

  return (
    <TouchableOpacity
      style={styles.travelPlanDetailsContainer}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Text style={styles.travelPlanDetailsText}>View all features</Text>
      <Text style={styles.travelPlanDetailsChevron}>›</Text>
    </TouchableOpacity>
  );
};

const TravelPlanDetails = withPlanDetails(TravelPlanDetailsComponent);

export default Features;
