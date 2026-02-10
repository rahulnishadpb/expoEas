import { COUNTRY_PRODUCT_IDS } from '../../lib/constant';
import { Text, View } from 'react-native';

function AddonLeft({ item, countryProductId }) {

  let coverText =
    !!item?.coverText
      ? countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
        ? `cover:` + item.coverText
        : `: ` + item.coverText
      : '';


  let termText =
    !!item?.termText
      ? countryProductId !== COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
        ? `Term: ` + item.termText
        : `Upto ` + item.termText
      : '';

  return (
    <View>
      <Text>{item.name}</Text>
      {coverText &&
        <Text>{coverText}</Text>
      }
      {
        termText &&
        <Text>{termText}</Text>
      }
    </View>
  );
}
export default AddonLeft;
