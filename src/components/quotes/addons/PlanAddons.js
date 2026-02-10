import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import AddonList from './AddonList';
import styles from './PlanAddonsStyle';

const PlanAddons = (props)=> {
    const[toggleAddons, setToggleAddons] = useState(false);

    const{freeAddons, optionalAddons,addons} = props;
    const isBothCard = freeAddons?.length && optionalAddons?.length;
    // toggle to handle open-close of modal for mobile addons
    const addonTooltipClicked = () => {
      setToggleAddons(!toggleAddons);
    };


    const renderAddons = (addons, type, isBothCard) => {
        // sort the addons array based on the premium value(we need to show addon with premium 0 first)
        const sortedAddons = addons.sort((a, b) => a.premium - b.premium);
        return (
            <View style={[
                styles.inclusionCard,
                isBothCard || addons?.length == 1 ? styles.inclusionCardHalf : styles.inclusionCardFull,
            ]}>
                <View style={styles.inclusionHeader}>
                    {addons?.length > 0 &&
                        <Text style={[styles.inclusionHeaderTitle, styles[`color${type}`]]}>
                            {`${addons.length} ${type}`}
                            <Text style={styles.boldText}> Riders</Text>
                        </Text>
                    }

                    <TouchableOpacity
                        style={styles.arrowCustom}
                        onPress={props.handleTermAddOns}
                        activeOpacity={0.7}
                    >
                        <View style={styles.arrowIcon} />
                    </TouchableOpacity>
                </View>
                <AddonList
                    {...props}
                    addons={sortedAddons}
                    toggleAddons={toggleAddons}
                    addonTooltipClicked={addonTooltipClicked}
                />
            </View>
        );
    };
    return (
        <View style={styles.addonLeft}>
            {!!(freeAddons?.length) && renderAddons(freeAddons, 'Included', isBothCard)}
            {!!(optionalAddons?.length) && renderAddons(optionalAddons, 'Optional', isBothCard)}
        </View>
    );

};

export default PlanAddons;

