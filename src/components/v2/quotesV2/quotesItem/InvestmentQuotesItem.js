import React from 'react';
import {View, Text} from 'react-native';
import InvestmentQuotesCard from '../../quotesCard/investmentQuotesCard/InvestmentQuotesCard';

const InvestmentQuotesItem = ({
  item,
  index,
  compareQuotesArray,
  quotes,
  planDetailsHandler,
  userSelectionHandler,
  isShowUsd,
  setIsShowUsd,
  globalStateEnquiries,
  enquiryId,
  refUrl,
  setIsLoader,
  isshortVisible,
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
              quotes.length - 1 == index &&
              newFilteredQuotes.length - 1 == i
                ? 50
                : 0,
          }}>
          <InvestmentQuotesCard
            isSelected={compareQuotesArray.find(
              quote => quote.planId == singleQuotes.planId,
            )}
            singleQuotes={singleQuotes}
            planDetailsHandler={planDetailsHandler}
            userSelectionHandler={userSelectionHandler}
            isShowUsd={isShowUsd}
            setIsShowUsd={setIsShowUsd}
            enquiries={globalStateEnquiries?.enquiries}
            enquiryId={enquiryId}
            refUrl={refUrl}
            setIsLoader={setIsLoader}
          />
        </View>
      ))}
    </View>
  );
};

export default InvestmentQuotesItem;
