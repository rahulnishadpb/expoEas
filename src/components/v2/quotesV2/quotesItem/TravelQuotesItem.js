import React from 'react';
import {View, Text} from 'react-native';
import AnnualTripCard from '../../quotesCard/travelQuotesCard/AnnualTripCard';
import TravelQuotesCard from '../../quotesCard/travelQuotesCard/TravelQuotesCard';
import getColors from '../../../../utilities/Color';

const TravelQuotesItem = ({
  item,
  index,
  countryProductId,
  enquiryId,
  refUrl,
  isAnnualTrip,
  setIsAnnualTrip,
  isShowCompareDetails,
  onLayoutHandler,
  PolicyTermModalHandler,
  selectedPlanArray,
  selectedShortArray,
  xAxis,
  selectedPlan,
  compareQuotesArray,
  comparsionDetailsPopupHandler,
  setIsSelected,
  shortListedPlan,
  planDetailsHandler,
  setIsShowAvailableRider,
  setSelectedRiderQuote,
  quickFilterVisibiltyHandler,
  quickFilterMasterIdHandler,
  isshortVisible,
  insurerCertificateHandler,
  userSelectionHandler,
  membersData,
  enquiries,
}) => {
  const Colors = getColors();

  if (item.type === 'title') {
    if (!item.title) {
      return null;
    }
    return (
      <View style={{alignSelf: 'center', padding: '2%'}}>
        <Text style={{fontSize: 16, color: Colors.V2_Text}}>
          ⎯⎯⎯ {item.title} ⎯⎯⎯
        </Text>
      </View>
    );
  } else if (item.type === 'annualTripCard') {
    return (
      <AnnualTripCard
        countryProductId={countryProductId}
        enquiryId={enquiryId}
        refUrl={refUrl}
        isAnnualTrip={isAnnualTrip}
        setIsAnnualTrip={setIsAnnualTrip}
      />
    );
  } else {
    return (
      <View
        style={{
          marginBottom:
            compareQuotesArray.length > 0 && quotes.length - 1 === index
              ? 50
              : 0,
        }}>
        <TravelQuotesCard
          isShowCompareDetails={isShowCompareDetails}
          onLayoutHandler={onLayoutHandler}
          PolicyTermModalHandler={PolicyTermModalHandler}
          selectedPlanArray={selectedPlanArray}
          selectedShortArray={selectedShortArray}
          xAxis={xAxis}
          selectedPlan={selectedPlan}
          compareQuotesArray={compareQuotesArray}
          comparsionDetailsPopupHandler={comparsionDetailsPopupHandler}
          isSelected={compareQuotesArray.some(
            compareSingleQuote =>
              compareSingleQuote.planId === item.planId,
          )}
          setIsSelected={setIsSelected}
          isShortSelected={shortListedPlan.some(
            shortArray => shortArray.planId === item.planId,
          )}
          singleQuotes={item}
          planDetailsHandler={planDetailsHandler}
          setIsShowAvailableRider={setIsShowAvailableRider}
          setSelectedRiderQuote={setSelectedRiderQuote}
          quickFilterVisibiltyHandler={quickFilterVisibiltyHandler}
          quickFilterMasterIdHandler={quickFilterMasterIdHandler}
          isshortVisible={isshortVisible}
          insurerCertificateHandler={insurerCertificateHandler}
          userSelectionHandler={userSelectionHandler}
          membersData={membersData || []}
          enquiryId={enquiryId}
          enquiries={enquiries}
          refUrl={refUrl}
        />
      </View>
    );
  }
};

export default TravelQuotesItem;
