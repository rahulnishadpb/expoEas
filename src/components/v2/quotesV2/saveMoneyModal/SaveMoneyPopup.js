import React, {useEffect, useMemo, useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {SvgUri} from 'react-native-svg';
import Strings from '../../../../utilities/Strings';
import {useDispatch, useSelector} from 'react-redux';
import createStyles from './style';
import SvgImage from '../../../../common/v2/image/SvgImage';
import getColors from '../../../../utilities/Color';
import Icons from '../../../../utilities/IconsV2';
import {submitFilter} from '../api/filterApiCall';
import {fetchEnquiries, fetchQuotes} from '../../../../../Actions';
import {Enquiries_Url} from '../../../../utilities/Url';
import {quoteScreenQuestion} from '../../../../../Reducer';
import AppUtils from '../../../../utilities/AppUtils';

const SaveMoneyPopup = ({
  quotes,
  enquiries,
  enquiryId,
  countryProductId,
  refUrl,
  limitedPayDropDown,
  onHeaderBackHandler,
  getValue,
  globalStateFilter,
  sortFiltersPayload,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const [limitedPayData, setLimitedPayData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [message, setMessage] = useState('');

  const dispatch = useDispatch();

  useEffect(() => {
    if (quotes) {
      const limitedPayDropDownData = quotes?.flatMap(
        quote => quote?.limitedPayDropDown ?? [],
      );
      setLimitedPayData(limitedPayDropDownData);
    }
  }, [quotes]);

  const onSaveMoneyHandler = async itemId => {
    try {
      setIsLoading(true);

      const updatedFilter = AppUtils.updateFilters(
        25,
        sortFiltersPayload?.filters,
        data => ({
          ...data,
          values: [itemId?.toString()],
        }),
      );

      const filterPayload = {
        enquiryId: enquiryId,
        filters: updatedFilter,
        sorts: sortFiltersPayload?.sorts,
      };

      // Submit filter
      const response = await submitFilter(filterPayload, refUrl);

      if (response && response.success) {
        // Fetch updated data
        let quoteParams = {enquiryId};
        let enquiriesParams = {enquiryIds: [enquiryId]};

        dispatch(
          fetchEnquiries({
            method: 'POST',
            url: Enquiries_Url,
            refUrl,
            params: enquiriesParams,
            countryProductId,
          }),
        );

        dispatch(fetchQuotes({quoteParams, countryProductId, refUrl}));

        // Update local state immediately for better UX
        if (enquiries?.enquiries?.[0]) {
          const updatedEnquiries = {
            ...enquiries,
            enquiries: enquiries.enquiries.map((enquiry, index) =>
              index === 0
                ? {
                    ...enquiry,
                    filters: filterPayload.filters,
                    sorts: filterPayload.sorts,
                  }
                : enquiry,
            ),
          };

          dispatch(
            quoteScreenQuestion({
              enquiries: updatedEnquiries,
            }),
          );
        }

        onHeaderBackHandler(); // close modal
      }
    } catch (error) {
      console.log('Save money filter application error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={style.container}>
      <Text style={style.text}>{Strings.SAVE_MONEY_WITH}</Text>
      <Text style={style.text1}>{Strings.PAY_FOR_LIMITED}</Text>
      <View style={style.detailContainer}>
        <Text style={style.detailText}>
          {enquiries?.enquiries?.[0]?.name} | {enquiries?.enquiries?.[0]?.age}{' '}
          {Strings.YRS}
        </Text>
      </View>

      {/* OPTIONS */}
      <View style={style.optionsContainer}>
        {limitedPayDropDown?.map((item, index) => {
          const isSelected = selectedId === item.id;
          return (
            <View key={item.id || index} style={style.container2}>
              {!isSelected ? (
                <TouchableOpacity
                  style={style.saveUptoSection}
                  onPress={() => setSelectedId(item.id)}>
                  <View style={style.deactiveContainer}>
                    <View style={style.checkmarkContainer} />
                    <Text style={style.yrsText}>
                      {item.years || item.id
                        ? `${item.years || item.id} Yrs`
                        : Strings.YRS_5}
                    </Text>
                  </View>
                  <Text style={style.text}>{Strings.SAVE_UPTO}</Text>
                  <View style={style.img}>
                    <SvgUri
                      uri={
                        'https://cdn.policybazaar.ae/pbuae/images/new-circle-deactive-mobile-app.svg'
                      }
                      height={60}
                      width={60}
                    />
                    <Text style={style.imgRateText}>{item?.info}%</Text>
                  </View>
                </TouchableOpacity>
              ) : (
                <View style={style.saveUptoSection1}>
                  <View style={style.activeContainer}>
                    <View style={style.checkmarkContainer1}>
                      <Text style={style.checkedText}>✓</Text>
                    </View>
                    <Text style={style.activeText}>
                      {item.years || item.id
                        ? `${item.years || item.id} Yrs`
                        : Strings.YRS_5}
                    </Text>
                  </View>
                  <Text style={style.text}>{Strings.SAVE_UPTO}</Text>
                  <View style={style.img}>
                    <SvgImage
                      url={Icons.IC_NEW_CIRCLE}
                      height={60}
                      width={60}
                      fill={Colors.BLUE_D1}
                    />
                    <Text style={style.imgRateText1}>{item.info}%</Text>
                  </View>
                </View>
              )}
            </View>
          );
        })}
      </View>

      {/* BUTTON */}
      <View style={style.buttonWrapper}>
        <TouchableOpacity
          style={[style.buttonContainer, isLoading && style.buttonDisabled]}
          disabled={isLoading}
          onPress={() => {
            if (selectedId) {
              onSaveMoneyHandler(selectedId);
            } else {
              setMessage('Please select a plan first');
              setTimeout(() => setMessage(''), 2000);
            }
          }}>
          <Text style={style.buttonText}>
            {isLoading ? 'Processing...' : Strings.SAVE_MONEY_NOW}
          </Text>
        </TouchableOpacity>
      </View>
      {message ? <Text style={style.smallMsg}>{message}</Text> : null}
    </View>
  );
};

export default SaveMoneyPopup;
