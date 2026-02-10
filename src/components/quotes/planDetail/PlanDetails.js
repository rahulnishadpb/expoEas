import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import withPlanDetails from '../hoc/WithPlanDetails';
import { PLAN_DETAILS } from '../../../utilities/Constants';
import styles from './PlanDetailsStyle';

// import { ShowInclusions } from '../showInclusions/ShowInclusion'; //only in web

const PlanDetails = ({ features, handleDetailsButtonClick, quote, countryProductId, className = 'btn--color-2 width--details' }) => {
  const handlePress = () => {
    if (handleDetailsButtonClick) {
      handleDetailsButtonClick(quote, PLAN_DETAILS);
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      <Text style={styles.planDetailsText}>Plan Details</Text>
      <Text style={styles.chevronIcon}>›</Text>
      {/* {features && (
        <ScrollView
          style={styles.keyFeatureList}
          showsVerticalScrollIndicator={false}
          nestedScrollEnabled={true}
        >
          <ShowInclusions
            inclusions={features}
          />
        </ScrollView>
      )} */}
    </TouchableOpacity>
  );
};

export default withPlanDetails(PlanDetails);
