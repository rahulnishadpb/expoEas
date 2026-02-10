import React, { useState, useCallback } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import withPlanDetails from '../../hoc/WithPlanDetails.js';
import { showHideDetails } from '../../actions/QuoteActions.js';
import ValidationUtils from '../../../../utilities/ValidationUtils.js';
import { updateEnquiryData } from '../../../v2/quotesV2/api/quoteApiCall.js';
import styles from './FeaturesStyle';
import SubTpaGroups from '../subTpaGroups/SubTpaGroups.js';
import CustomTooltip from '../../../../common/tooltip/CustomTooltip';
import Icons from '../../../../utilities/IconsV2';

const TOOLTIP_NOTE = 'The list of hospitals & clinics where your health insurance plan can be applied.';

const Features = ({
  title,
  features,
  quote,
  setLocalSubTpaInEnquiry,
  setShowAllFeatures,
  handleDetailsButtonClick,
}) => {
  const [showTpa, setShowTpa] = useState(false);
  const dispatch = useDispatch();
  const { countryProductId, enquiryId, refUrl } = useSelector(state => state.quotesReducer);

  const handleClosePopup = useCallback(() => {
    setShowTpa(false);
  }, []);

  const handleApplyLocalFilter = useCallback((selectedQuote) => {
    handleClosePopup();

    if (!selectedQuote || !ValidationUtils.checkValueExists(selectedQuote.subTpaId)) {
      return;
    }

    if (setLocalSubTpaInEnquiry) {
      setLocalSubTpaInEnquiry(
        `${selectedQuote.planId}subTpaDD`,
        selectedQuote.subTpaId
      );
    }

    const formData = {
      countryProductId: 3,
      [`${selectedQuote.planId}subTpaDD`]: {
        dataType: 2,
        value: selectedQuote.subTpaId,
      },
    };

    updateEnquiryData(formData, enquiryId, refUrl);
  }, [setLocalSubTpaInEnquiry, enquiryId, handleClosePopup, refUrl]);

  const handleShowAllFeatures = useCallback(() => {
    // Use new QuotesV2 approach if handleDetailsButtonClick is available
    if (handleDetailsButtonClick) {
      handleDetailsButtonClick(quote, 'Network List');
    }
    // Use setShowAllFeatures prop (for backward compatibility)
    else if (setShowAllFeatures) {
      setShowAllFeatures(null, quote);
    }
    // Fallback to Redux dispatch approach
    else {
      let planId = countryProductId === 3 ? `${quote.planId}_${quote.copaymentGroupId}` : quote.planId;
      dispatch(showHideDetails(planId, 2));
    }
  }, [handleDetailsButtonClick, setShowAllFeatures, dispatch, quote, countryProductId]);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.networkListContainer}
        onPress={handleShowAllFeatures}
        activeOpacity={0.7}
      >
        <View style={styles.networkListLeft}>
          <Text style={styles.networkListText}>{title} List</Text>
          <CustomTooltip text={TOOLTIP_NOTE}>
            <Image
              style={{width: 16, height: 16}}
              resizeMode="contain"
              source={Icons.IC_INFORMATION}
            />
          </CustomTooltip>
        </View>
      </TouchableOpacity>

      {/* SubTpaGroups Modal (keep for backward compatibility) */}
      {showTpa && (
        <SubTpaGroups
          selectedId={quote?.subTpaId}
          subTpaGroups={quote?.subTpaGroups}
          quote={quote}
          closePopup={handleClosePopup}
          applyLocalFilter={handleApplyLocalFilter}
        />
      )}
    </View>
  );
};

export default Features;
export const FeaturesWithPlanDetails = withPlanDetails(Features);
