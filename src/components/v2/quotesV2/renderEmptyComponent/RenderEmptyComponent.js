import { View} from 'react-native';
import AnnualTripCard from '../../quotesCard/travelQuotesCard/AnnualTripCard';
import NoQuotesCard from '../../quotesCard/noQuotesCard/NoQuotesCard';
import React from 'react';
import getColors from '../../../../utilities/Color';
import Loader from '../../../../common/v2/loader/Loader';

const RenderEmptyComponent = ({
  isshortVisible,
  globalStateEnquiriesIsLoading,
  globalStateQuotesIsLoading,
  isAnnualTrip,
  countryProductId,
  enquiryId,
  refUrl,
  setIsAnnualTrip,
}) => {
  const Colors = getColors();
  if (isshortVisible) return null;

  const isLoading = globalStateEnquiriesIsLoading || globalStateQuotesIsLoading;

  if (isLoading) {
    return (
      <View style={{marginTop: '45%'}}>
       <Loader/>
      </View>
    );
  }

  if (countryProductId === 2 && typeof isAnnualTrip !== 'undefined') {
    return (
      <View>
        <NoQuotesCard />
        <AnnualTripCard
          countryProductId={countryProductId}
          enquiryId={enquiryId}
          refUrl={refUrl}
          isAnnualTrip={isAnnualTrip}
          setIsAnnualTrip={setIsAnnualTrip}
        />
      </View>
    );
  }

  return <NoQuotesCard />;
};

export default RenderEmptyComponent;
