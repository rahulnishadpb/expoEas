import React from 'react';
import {View, Text} from 'react-native';
import TermQuotesCard from '../../quotesCard/termQuotesCard/TermQuotesCard';

const TermQuotesItem = ({
  item,
  index,
  compareQuotesArray,
  quotes,
  isShowCompareDetails,
  onLayoutHandler,
  PolicyTermModalHandler,
  selectedPlanArray,
  selectedShortArray,
  xAxis,
  selectedPlan,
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
}) => {
  const newFilteredQuotes = item.quotes;

  return (
    <View key={item.title + index}>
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
          style={{
            marginBottom:
              compareQuotesArray.length > 0 &&
              quotes.length - 1 === index &&
              newFilteredQuotes.length - 1 === i
                ? 50
                : 0,
          }}>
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
            isSelected={compareQuotesArray.some(
              compareSingleQuote =>
                compareSingleQuote.planId === singleQuotes.planId,
            )}
            setIsSelected={setIsSelected}
            isShortSelected={shortListedPlan.some(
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

export default TermQuotesItem;
