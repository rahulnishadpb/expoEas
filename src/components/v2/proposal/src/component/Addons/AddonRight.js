import { isNil } from 'lodash';
import { COUNTRY_PRODUCT_IDS } from '../../lib/constant';
import { View, Text } from 'react-native';

const PLAN_1641 = 1641

function AddonRight( { addon, countryProductId, planId } ) {
  const { is_included = null, is_selected = null, } = addon

  let addonStatus = ''
  let premium = addon?.premium || addon?.sumInsured

  if (is_included) {
    addonStatus = 'Included'
    if (!isNil(premium)) {
      if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
        && premium === 0
        && addon?.showPriceOnRequest
      ) {
        addonStatus = 'On request'
      } else {
        addonStatus = `AED ${premium}`;
        if (premium <= 0) {
          addonStatus = `Free`;
        }

      }
    }

  } else if (!is_included) {

    if (planId === PLAN_1641 && premium === 0) {
      if (is_selected) {
        addonStatus = 'Included'
      } else {
        addonStatus = 'On Request'
      }

    } else if (premium > 0 && addon?.showPriceOnRequest) {
      addonStatus = `On Request AED ${premium}`;

      if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5) {
        addonStatus = 'On Request'
      }
    } else if (!isNil(premium)) {

      if (premium === 0) {
        if (addon?.showPriceOnRequest && countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5) {
          addonStatus = `On Request`;
        }
      } else if (premium > 0) {
        addonStatus = `AED ${premium}`;
      }

    }
  } else if (!isNil(premium)) {
    if (countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
      && premium === 0
      && addon?.showPriceOnRequest
    ) {
      addonStatus = 'On request'
    } else {
      addonStatus = `AED ${premium}`;
      if (premium < 0) {
        addonStatus = `Free`;
      }
    }
  }

  return (
    <View>
      <Text>{addonStatus}</Text>
    </View>

  );
}

export default AddonRight;
