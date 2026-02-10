import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import styles from './TermInclusionStyle';

function TermInclusion({freeAddons,optionalAddons,addOns,cardName,cardButtonColorGreen,cardButtonColorRed,handleTermAddOns}) {
  return (
    <View style={[styles.container, styles[cardName]]}>
      {addOns?.length ? (
        <View style={styles.addonsContainer}>
          {!!freeAddons?.length && (
            <TouchableOpacity
              style={[styles.inclusionBlock, styles[cardButtonColorGreen]]}
              onPress={handleTermAddOns}
              activeOpacity={0.8}
            >
              <View style={styles.inclusionTextWrapper}>
                <Text style={[styles.inclusionText, styles[`${cardButtonColorGreen}-text`]]}>{`${freeAddons.length}\nIncluded`}</Text>
                <View style={styles.riderTextContainer}>
                  <Text style={styles.darkText}> Rider(s)</Text>
                  <Icon name="keyboard-arrow-down" size={16} color="#666" style={styles.dropdownIcon} />
                </View>
              </View>
            </TouchableOpacity>
          )}

          {optionalAddons?.length > 0 && (
            <TouchableOpacity
              style={[styles.inclusionBlock, styles[cardButtonColorRed]]}
              onPress={handleTermAddOns}
              activeOpacity={0.8}
            >
              <View style={styles.inclusionTextWrapper}>
                <Text style={[styles.inclusionText, styles[`${cardButtonColorRed}-text`]]}>{`${optionalAddons.length} \nOptional`}</Text>
                <View style={styles.riderTextContainer}>
                  <Text style={styles.darkText}> Rider(s)</Text>
                  <Icon name="keyboard-arrow-down" size={16} color="#666" style={styles.dropdownIcon} />
                </View>
              </View>
            </TouchableOpacity>
          )}
        </View>
      ) : (
        <Text style={styles.noAddons}>Rider(s): Not Available</Text>
      )}
    </View>
  );
}

export default TermInclusion;
