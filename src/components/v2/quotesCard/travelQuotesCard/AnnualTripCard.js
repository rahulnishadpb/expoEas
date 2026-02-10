import React, {useState, useEffect, useMemo} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import {SvgUri} from 'react-native-svg';
import {updateEditUserInfo} from './api/editInfoApiCall';
import {useDispatch, useSelector} from 'react-redux';
import {fetchQuotes} from '../../../../../Actions';
import Configs from '../../../../api/Configs';
import createStyles from './style';
import getColors from '../../../../utilities/Color';
import Strings from '../../../../utilities/Strings';

const AnnualTripCard = ({
  singleQuotes,
  isAnnualTrip,
  refUrl,
  countryProductId,
  enquiryId,
  setIsAnnualTrip,
  ...props
}) => {
  const style = useMemo(() => createStyles(), []);
  const Colors = getColors();
  const dispatch = useDispatch();
  const [isTripSelected, setIsTripSelected] = useState(false);
  const onTripSelectedHandler = () => {
    setIsTripSelected(!isTripSelected);
  };
  let travelMultipleTripData = [
    {
      id: 0,
      title: 'Single trip plans',
      content: 'This plan covers your single international trip',
    },
    {
      id: 1,
      title: 'Multi trip plans',
      content:
        'Travelling multiple times in a year, save more by buying an Annual Multi Trip Plan (Frequent Flyer Plan)',
    },
  ];
  const updateEditUserInfoHandler = async isAnnualTrip => {
    const data = await updateEditUserInfo({
      url: Configs.BASE_URL + '/' + 'user/enquiry',
      method: 'PUT',
      params: {
        isAnnualTrip,
        enquiryId,
      },
      refUrl,
    });
    if (data.success) {
      dispatch(
        fetchQuotes({
          quoteParams: {
            enquiryId: enquiryId,
          },
          countryProductId,
          refUrl,
        }),
      );
      setIsAnnualTrip(isAnnualTrip);
    }
  };
  const TravelMultipleTripCard = ({singleTravelMultipleTrip, isSelected}) => {
    return (
      <View
        style={[
          style.singleTripSection,
          isSelected && style.singleTripSection2,
        ]}>
        <View style={style.sectionText}>
          <View style={style.sectionText1}>
            <Text style={style.tripText}>{singleTravelMultipleTrip.title}</Text>
            {isSelected && (
              <View style={[style.selectedCheckmarkContainer]}>
                <Text style={style.selectedCheckmarkText}>✓</Text>
              </View>
            )}
          </View>
          <Text style={style.tripText1}>
            {singleTravelMultipleTrip.content}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            style.bottomSelect,
            isSelected && {backgroundColor: Colors.GRAY26},
          ]}
          onPress={() => {
            updateEditUserInfoHandler(singleTravelMultipleTrip.id);
          }}>
          <Text style={style.selectText}>
            {isSelected ? 'Selected' : 'Select'}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={style.travellingContainer}>
      <View style={style.travellingSection}>
        <View style={style.multipleContainer}>
          <SvgUri
            height={20}
            width={20}
            uri="https://cdn.policybazaar.ae/pbuae/images/icon-light.svg"
          />
        </View>
        <Text style={style.multipleText}>
          {Strings.TRAVELLING_MULTIPLE_TIMES_A_YEAR}
        </Text>
      </View>
      <View style={style.selectionBox}>
        <ScrollView
          indicatorStyle={'black'}
          horizontal
          showsHorizontalScrollIndicator={false}>
          <View style={{flexDirection: 'row'}}>
            {travelMultipleTripData.map(singleTravelMultipleTrip => {
              return (
                <TravelMultipleTripCard
                  isSelected={
                    (isAnnualTrip && singleTravelMultipleTrip.id == 1) ||
                    (!isAnnualTrip && singleTravelMultipleTrip.id == 0)
                  }
                  singleTravelMultipleTrip={singleTravelMultipleTrip}
                  key={singleTravelMultipleTrip.id}
                />
              );
            })}
          </View>
        </ScrollView>
      </View>
    </View>
  );
};
export default AnnualTripCard;
