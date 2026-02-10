import React from 'react';
import { View } from 'react-native';
import AddOnModal from './AddOnModal';
import AddonItem from "./AddonItem";
import styles from './PlanAddonsStyle';

/**
 * Component for showing listing of addons.
 *
 * @component
 * @addonList
 */
const AddonList = (props)=>{

    const renderAddonList = (addons) => {
        if (addons?.length) {
            return (
                <View style={styles.addonLeftUl}>
                    {addons.map((addon, index) => {
                        return addon.is_available ?
                            <AddonItem
                                {...props}
                                key={index}
                                index={index}
                                item={addon}
                            />
                            : null
                    })}
                </View>
            )
        }

        return null;
    }

    return (
        <View style={styles.addonListContainer}>
            {renderAddonList(props.addons)}
            {props.toggleAddons &&
                <AddOnModal
                    {...props}
                    addons={props.addons}
                    abortV2Calls={props.abortV2Calls}
                />
            }
        </View>
    )
}
export default AddonList;