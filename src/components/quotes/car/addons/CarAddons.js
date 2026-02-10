import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import AddOnModal from '../../addons/AddOnModal';
import { styles } from './CarAddonsStyle';
import Icons from '../../../../utilities/IconsV2.js';

const CarAddons = (props) => {
  const [toggleAddons, setToggleAddons] = useState(false);

  let optionalAddons = props.addons?.filter(
    (addon) => addon?.is_available && !addon.is_included && addon.premium > 0
  );
  let freeAddons = props.addons?.filter(
    (addon) =>
      addon?.is_available &&
      addon.is_included
  );
  let addonsText = `${freeAddons.length ? `${freeAddons.length} Included` : ''}${freeAddons?.length && optionalAddons?.length ? ' & ' : ''}${optionalAddons?.length ? `${optionalAddons.length} Optional` : ''}`;

  // Toggle to handle open-close of modal
  const addonTooltipClicked = () => {
    setToggleAddons(!toggleAddons);
  };

  return (
    <View>
      <View style={styles.addonsContainer}>
        <Text style={styles.addonsLabel}>Addons:</Text>
        {addonsText ? (
          <TouchableOpacity
            style={styles.addonButton}
            onPress={addonTooltipClicked}
            activeOpacity={0.7}
          >
            <Text style={styles.addonButtonText}>{addonsText}</Text>
            <Image
              source={{ uri: Icons.IC_RIGHT_CHEVRON }}
              style={styles.arrowIcon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ) : (
          <Text style={styles.noAddonsText}>Not Available</Text>
        )}
      </View>
      {toggleAddons && (
        <AddOnModal
          {...props}
          addons={props.addons
            ?.filter((addon) => addon?.is_available)
            .sort((a, b) => a.premium - b.premium)}
          abortV2Calls={props.abortV2Calls}
          toggleAddons={toggleAddons}
          addonTooltipClicked={addonTooltipClicked}
        />
      )}
    </View>
  );
};

export default CarAddons;
