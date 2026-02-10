import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Animated,
  Easing,
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import createStyles from './style';
import {useSelector} from 'react-redux';
import getColors from '../../../../utilities/Color';
import SvgImage from '../../../../common/v2/image/SvgImage';
import Icons from '../../../../utilities/IconsV2';
import {submitFilter} from '../api/filterApiCall';

const SaveUptoView = ({
  limitedData,
  handleSaveMoneyModal,
  countryProductId,
  sortFiltersPayload,
  refUrl,
  refreshHandler,
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const rotateValue = useRef(new Animated.Value(0)).current;
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const startRotation = () => {
      rotateValue.setValue(0);
      Animated.timing(rotateValue, {
        toValue: 1,
        duration: 5000,
        useNativeDriver: true,
        easing: Easing.linear,
      }).start(() => startRotation());
    };

    startRotation();
  }, [rotateValue]);

  const rotateInterpolation = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['360deg', '0deg'],
  });

  const animatedStyle = {
    transform: [{rotate: rotateInterpolation}],
  };

  const handleClick = () => {
    if (limitedData?.isChecked) {
      removeSaveUpTo();
    } else if (handleSaveMoneyModal) {
      handleSaveMoneyModal(true);
    }
  };

  const removeSaveUpTo = async () => {
    try {
      // Close modal
      handleSaveMoneyModal(false);
      const updatedFilter = sortFiltersPayload?.filters?.filter(
        filter => filter.filterSortMasterId !== 25,
      );

      const filterPayload = {
        enquiryId: sortFiltersPayload?.enquiryId,
        filters: updatedFilter,
        sorts: sortFiltersPayload?.sorts,
      };
      setIsLoading(true);

      // Submit filter
      const response = await submitFilter(filterPayload, refUrl);

      if (response && response.success) {
        // Fetch updated data
        let quoteParams = {
          enquiryId: sortFiltersPayload?.enquiryId,
        };
        let enquiriesParams = {
          enquiryIds: [sortFiltersPayload?.enquiryId],
        };

        if (refreshHandler) {
          refreshHandler({
            isOnlyQuotesNeedtoRefresh: true,
            isHardRefreshTriggered: true,
            isOnlyEnquiriesNeedtoRefresh: true,
            isOnlyFiltersNeedtoRefresh: true,
          });
        }
      }
    } catch (error) {
      console.log('Save money filter application error:', error);
      // Reopen modal on error or show error message
    } finally {
      setIsLoading(false);
    }
  };

  if (countryProductId == 5) {
    return (
      <TouchableOpacity
        style={[style.floatingShortlistSection, {opacity: isLoading ? 0.6 : 1}]}
        onPress={handleClick}
        disabled={isLoading}
        activeOpacity={0.7}>
        {isLoading ? <ActivityIndicator size="small" /> : renderSaveUpTo()}
      </TouchableOpacity>
    );
  }
  return <>{renderSaveUpTo()}</>;

  function renderSaveUpTo() {
    return (
      <View style={style.container}>
        <Animated.View style={[animatedStyle]}>
          <SvgImage
            {...style.svg}
            url={Icons.IC_NEW_CIRCLE}
            fill={Colors.BLUE_D1}
          />
        </Animated.View>
        <Text style={style.rateText}>{limitedData?.info}%</Text>
      </View>
    );
  }
};

export default SaveUptoView;
