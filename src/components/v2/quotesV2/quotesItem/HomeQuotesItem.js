import React from 'react';
import {View, Text} from 'react-native';
import HomeQuotesCard from '../../quotesCard/homeQuotesCard/HomeQuotesCard';
import NoQuotesCard from '../../quotesCard/noQuotesCard/NoQuotesCard';

const HomeQuotesItem = ({
  item,
  index,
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
  shortListedPlan,
  planDetailsHandler,
  setIsShowAvailableRider,
  setSelectedRiderQuote,
  quickFilterVisibiltyHandler,
  quickFilterMasterIdHandler,
  isshortVisible,
  insurerCertificateHandler,
  userSelectionHandler,
  isFinalLoaderVisible,
}) => {
  return (
    <View key={item.title + index}>
      {item.title && item.quotes.length > 0 && (
        <View style={{alignSelf: 'center', padding: '2%'}}>
          <Text style={{fontSize: 16, color: '#736b68'}}>
            ⎯⎯⎯ {item.title} ⎯⎯⎯
          </Text>
        </View>
      )}
      {item.quotes?.map((singleQuotes, i) => (
        <View
          key={singleQuotes?.planId}
          style={{
            marginBottom:
              compareQuotesArray.length > 0 &&
              index === item.length - 1 &&
              i === item.quotes.length - 1
                ? 50
                : 0,
          }}>
          <HomeQuotesCard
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
              q => q.planId === singleQuotes.planId,
            )}
            setIsSelected={setIsSelected}
            isShortSelected={shortListedPlan.find(
              q => q.planId === singleQuotes.planId,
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
      {!isFinalLoaderVisible &&
        !isshortVisible &&
        item?.quotes?.length === 0 && <NoQuotesCard />}
    </View>
  );
};

export default HomeQuotesItem;
