import { useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import createStyles from './style';

// if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
//   UIManager.setLayoutAnimationEnabledExperimental(true);
// }

const COUNTRY_PRODUCT_IDS = {
  PRODUCT_ID_5: 5,
};

function AddonInfo({ addons = [], addonPremium = {}, countryProductId, planId }) {
  const [isAccordionOpen, setIsAccordionOpen] = useState(false);
  const styles = useMemo(() => createStyles(), []);

  const includedAddons = addons.filter(
    (addon) => addon.is_available && (addon.is_selected || addon.is_included)
  );

  if (!includedAddons.length) return null;

  const toggleAccordion = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setIsAccordionOpen((prev) => !prev);
  };

  return (
    <View style={styles.wrap}>
      <TouchableOpacity style={styles.title} onPress={toggleAccordion}>
        <AddonHead
          premium={addonPremium}
          countryProductId={countryProductId}
          addonCount={includedAddons.length}
        />
        <View style={styles.arrowContainer}>
          <Icon
            name="chevron-down"
            size={16}
            color="#666"
            style={isAccordionOpen ? styles.arrowOpen : styles.arrow}
          />
        </View>
      </TouchableOpacity>

      {isAccordionOpen && (
        <AddonBody
          includedAddons={includedAddons}
          countryProductId={countryProductId}
          planId={planId}
        />
      )}
    </View>
  );
}

function AddonHead({ premium = {}, countryProductId, addonCount }) {
  const styles = useMemo(() => createStyles(), []);

  const addonTitle =
    premium.id > 0
      ? countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
        ? 'Total Rider(s) Premium'
        : 'Total Addon(s) Premium'
      : '';

  const addonName =
    countryProductId === COUNTRY_PRODUCT_IDS.PRODUCT_ID_5
      ? 'Rider(s)'
      : 'Addons Included:';

  return (
    <View style={styles.headRow}>
      {addonCount > 1 && <Text style={styles.count}>{addonCount}</Text>}
      <Text style={styles.headText}>{addonName}</Text>
      {addonTitle ? <Text style={styles.headText}>{addonTitle}</Text> : null}
      {premium?.value > 0 && (
        <Text style={styles.headText}>
          {premium?.unit} {premium?.value}
        </Text>
      )}
    </View>
  );
}

function AddonBody({ includedAddons, countryProductId, planId }) {
  const styles = useMemo(() => createStyles(), []);
  
  return (
    <View style={styles.body}>
      {includedAddons.map((addon, index) => (
        <View key={index} style={styles.listItem}>
          <AddonLeft item={addon} countryProductId={countryProductId} />
          <AddonRight addon={addon} countryProductId={countryProductId} planId={planId} />
        </View>
      ))}
    </View>
  );
}

function AddonLeft({ item }) {
  const styles = useMemo(() => createStyles(), []);

  return (
    <View style={styles.left}>
      <MaterialIcons name="check-circle" size={14} color="#4bd37b" style={styles.icon} />
      <Text style={styles.leftText}>{item.name}</Text>
    </View>
  );
}

function AddonRight({ addon }) {
  const styles = useMemo(() => createStyles(), []);

  return (
    <Text style={styles.rightText}>Included</Text>
  );
}

export default AddonInfo;
