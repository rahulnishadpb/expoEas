import {View} from 'react-native';
import CarBanner from '../../quotesCard/carQuotesCard/CarBanner';
import CarQuotesCard from '../../quotesCard/carQuotesCard/CarQuotesCard';

const CarQuotesItem = ({
  item,
  index,
  globalStateQuotesPageAddons,
  isBorRequired,
  quickFilterMasterIdHandler,
  quickFilterVisibiltyHandler,
  selectedPlanArray,
  selectedShortArray,
  setIsShowAvailableRider,
  setSelectedRiderQuote,
  planDetailsHandler,
  compareQuotesArray,
  comparsionDetailsPopupHandler,
  setIsSelected,
  userSelectionHandler,
  handleSplitTabbyPopup,
  setIsBorEligible,
  setBorEligibleQuotes,
  globalStateRetry,
  isshortVisible,
}) => {
  const newFilteredQuotes = item.quotes;

  return (
    <View key={item.title + index}>
      {newFilteredQuotes.length > 0 &&
        newFilteredQuotes?.map((singleQuotes, i) => (
          <View key={`${singleQuotes.planId}-${i}`}>
            {i === 0 && index === 0 && globalStateQuotesPageAddons && (
              <CarBanner
                pbAdvantageUrl={globalStateQuotesPageAddons?.pbAdvantageUrl}
              />
            )}
            <CarQuotesCard
              key={singleQuotes.planId}
              isBorRequired={isBorRequired}
              singleQuote={singleQuotes}
              quickFilterMasterIdHandler={quickFilterMasterIdHandler}
              quickFilterVisibiltyHandler={quickFilterVisibiltyHandler}
              selectedPlanArray={selectedPlanArray}
              selectedShortArray={selectedShortArray}
              setIsShowAvailableRider={setIsShowAvailableRider}
              setSelectedRiderQuote={setSelectedRiderQuote}
              planDetailsHandler={planDetailsHandler}
              compareQuotesArray={compareQuotesArray}
              comparsionDetailsPopupHandler={comparsionDetailsPopupHandler}
              isSelected={false}
              setIsSelected={setIsSelected}
              isShortSelected={singleQuotes.isShortlisted}
              isshortVisible={isshortVisible}
              userSelectionHandler={userSelectionHandler}
              handleSplitTabbyPopup={handleSplitTabbyPopup}
              setIsBorEligible={setIsBorEligible}
              setBorEligibleQuotes={setBorEligibleQuotes}
              isQuotesLoading={globalStateRetry}
            />
          </View>
        ))}
    </View>
  );
};

export default CarQuotesItem;
