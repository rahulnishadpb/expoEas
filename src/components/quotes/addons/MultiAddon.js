import React from 'react';
import { View, Text } from 'react-native';
import styles from './PlanAddonsStyle';
import CustomSelectDropdown from '../../../common/v2/fields/customDropdown/CustomSelectDropdown';

const renderDropdown = (items, placeholder, label, key, index, value, onSelect) => {
    let keyText = `field-${key}-${index}`;
    let commonProps = {
        fieldId: keyText,
        title: label,
        value: value,
        selectedValues: value,
        isSelected: !!value,
        placeholder: placeholder,
    };
    return (
        <View style={styles.dropdownContainer}>
            <View style={styles.dropdownItem}>
                <CustomSelectDropdown
                    {...commonProps}
                    options={(items || [])?.map(item => {
                        return { ...item, value: item.id, label: item.name };
                    })}
                    onSelect={value => {
                        onSelect(value, key);
                    }}
                    showIndividualFields={false}
                    quickSuggestionEnabled={false}
                    isMultiSelect={false}
                />

            </View>
        </View>
    );
};

const MultiAddon = (props) => {
    const { addon, titleText, index, showCoverTerm, multiAddon, onDropdownChange, title } = props;

    return (
        <View style={styles.multiAddonContainer}>
            {showCoverTerm && (addon?.covers && addon?.covers.length > 0 ||
                addon?.terms && addon?.terms.length > 0) ? (
                <View style={styles.addonDropdown}>
                    {/* <View style={styles.dropdownTitle}>
                        <Text style={styles.dropdownTitleText}>{titleText}</Text>
                    </View> */}
                    {addon?.covers && addon?.covers.length > 0 && showCoverTerm ?
                        renderDropdown(addon?.covers, '', title || 'Cover',
                            'cover', index, multiAddon?.cover, onDropdownChange) : null}
                    {addon?.terms && addon?.terms.length > 0 && showCoverTerm ?
                        renderDropdown(addon?.terms, 'Select Term', 'Term',
                            'term', `${props.addon.id}-${index}`, multiAddon?.term, onDropdownChange) : null}
                </View>
            ) : null}
        </View>
    );
};

export default MultiAddon;
