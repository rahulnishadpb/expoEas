import React from 'react';
import {View, Text} from 'react-native';
import TermQuotesCard from '../../quotesCard/termQuotesCard/TermQuotesCard';

const DefaultQuotesItem = ({
  item,
  searchText,
  isshortVisible,
  shortListedPlan,
  compareQuotesArray,
  isShowCompareDetails,
  onLayoutHandler,
  PolicyTermModalHandler,
  selectedPlanArray,
  selectedShortArray,
  xAxis,
  selectedPlan,
  comparsionDetailsPopupHandler,
  setIsSelected,
  planDetailsHandler,
  setIsShowAvailableRider,
  setSelectedRiderQuote,
  quickFilterVisibiltyHandler,
  quickFilterMasterIdHandler,
  insurerCertificateHandler,
  userSelectionHandler,
}) => {
  const newFilteredQuotes = item.quotes
    .filter(singleQuote => {
      if (
        searchText &&
        (singleQuote.planName
          .toLowerCase()
          .includes(searchText.toLowerCase()) ||
          singleQuote.providerName
            .toLowerCase()
            .includes(searchText.toLowerCase()))
      ) {
        return singleQuote;
      }
      if (!searchText) {
        return singleQuote;
      }
    })
    .filter(singleQuote => {
      if (isshortVisible) {
        return shortListedPlan.find(
          newFilteredQuote =>
            newFilteredQuote.planId === singleQuote.planId,
        );
      } else {
        return singleQuote;
      }
    });

  return (
    <View>
      {item.title && newFilteredQuotes.length > 0 && !isshortVisible && (
        <View style={{alignSelf: 'center', padding: '2%'}}>
          <Text style={{fontSize: 16, color: '#736b68'}}>
            ⎯⎯⎯ {item.title} ⎯⎯⎯
          </Text>
        </View>
      )}
      {newFilteredQuotes?.map((singleQuotes, i) => (
        <View
          key={singleQuotes.planId}
          style={{marginBottom: compareQuotesArray.length > 0 ? 50 : 0}}>
          <TermQuotesCard
            isShowCompareDetails={isShowCompareDetails}
            onLayoutHandler={onLayoutHandler}
            PolicyTermModalHandler={PolicyTermModalHandler}
            selectedPlanArray={selectedPlanArray}
            selectedShortArray={selectedShortArray}
            xAxis={xAxis}
            selectedPlan={selectedPlan}
            compareQuotesArray={compareQuotesArray}
            comparsionDetailsPopupHandler={comparsionDetailsPopupHandler}
            isSelected={compareQuotesArray.find(
              compareSingleQuote =>
                compareSingleQuote.planId === singleQuotes.planId,
            )}
            setIsSelected={setIsSelected}
            isShortSelected={shortListedPlan.find(
              shortArray => shortArray.planId === singleQuotes.planId,
            )}
            singleQuotes={singleQuotes}
            planDetailsHandler={planDetailsHandler}
            setIsShowAvailableRider={setIsShowAvailableRider}
            setSelectedRiderQuote={setSelectedRiderQuote}
            quickFilterVisibiltyHandler={quickFilterVisibiltyHandler}
            quickFilterMasterIdHandler={quickFilterMasterIdHandler}
            isshortVisible={isshortVisible}
            insurerCertificateHandler={insurerCertificateHandler}
            userSelectionHandler={userSelectionHandler}
          />
        </View>
      ))}
    </View>
  );
};

export default DefaultQuotesItem;
