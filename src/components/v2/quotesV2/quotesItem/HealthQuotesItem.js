import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import HealthQuotesCard from '../../quotesCard/healthQuotesCard/HealthQuotesCard';
import CustomImage from '../../../../common/v2/fields/customImage/CustomImage';
import getColors from '../../../../utilities/Color';

const HealthQuotesItem = ({
  item,
  index,
  healthQuote,
  showhealthQuote,
  setShowhealthQuote,
  commonCardProps,
  style,
}) => {
  const Colors = getColors();
  const singleQuotes = healthQuote?.seen[item];

  return (
    <View key={index + singleQuotes?.payableAmount?.id}>
      <HealthQuotesCard {...commonCardProps(singleQuotes)} />
      {showhealthQuote?.[item] &&
        healthQuote?.duplicate[item]?.map((singleQuotes, index) => (
          <HealthQuotesCard
            key={index + singleQuotes?.planId}
            {...commonCardProps(singleQuotes)}
          />
        ))}
      {healthQuote?.duplicate[item].length > 0 && (
        <TouchableOpacity
          onPress={() =>
            setShowhealthQuote({
              ...showhealthQuote,
              [item]: !showhealthQuote[item],
            })
          }
          style={style.healthViewMoreButtonContainer}>
          <Text style={style.healthButtonText}>
            {showhealthQuote?.[item]
              ? 'Hide'
              : `View ${healthQuote?.duplicate[item]?.length} More`}{' '}
            Plans
          </Text>
          <CustomImage
            style={[
              style.downChevronImg,
              {tintColor: Colors.RIGHT_IC_BLUE11},
            ]}
            resizeMode="contain"
            source={{
              uri: 'https://cdn.policybazaar.ae/pbuae/images/down-chevron-mobile-app.png',
            }}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default HealthQuotesItem;
