import React, {useMemo, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import createStyles from './style';
import {useSelector} from 'react-redux';
import getColors from '../../../../utilities/Color';
import {submitFilter} from '../../quotesV2/api/filterApiCall';

const SaveUpToV2 = ({
  limitedData,
  handleSaveMoneyModal,
  sortFiltersPayload,
  refUrl,
  refreshHandler,
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [isLoading, setIsLoading] = useState(false);
  const handleClick = () => {
    if (limitedData?.isChecked) {
      removeSaveUpTo();
    } else if (handleSaveMoneyModal) {
      handleSaveMoneyModal(true);
    }
  };
  const payTermValue = sortFiltersPayload?.filters?.find(
    item => item?.filterSortMasterId == 25,
  )?.values?.[0];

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

  return (
    <TouchableOpacity
      style={[style.floatingShortlistSection]}
      onPress={handleClick}>
      {renderSaveUpTo()}
    </TouchableOpacity>
  );

  function renderSaveUpTo() {
    return (
      <View style={style.pill}>
        <View style={style.dotContainer}>
          <View style={style.dotBg} />
          <View style={style.dot} />
        </View>
        {limitedData?.isChecked ? (
          <Text style={style.payText}>
            Pay Term <Text style={style.strong}>{payTermValue} Years</Text>
          </Text>
        ) : (
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text style={style.savetitle}>
              Save upto <Text style={style.strong}>{limitedData?.info}%</Text>
            </Text>
            <View style={style.limitedBG}>
              <Text style={style.limitedText}>LIMITED PAY TERM</Text>
            </View>
          </View>
        )}
      </View>
    );
  }
};

export default SaveUpToV2;
